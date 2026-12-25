"""Browser regression checks. See README for the optional Playwright setup."""

import functools
import http.server
import os
from pathlib import Path
import threading
import unittest

from playwright.sync_api import sync_playwright


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass


class SimulatorTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        directory = str(Path(__file__).resolve().parents[1])
        handler = functools.partial(QuietHandler, directory=directory)
        cls.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.playwright = sync_playwright().start()
        cls.browser = cls.playwright.chromium.launch(
            executable_path=os.environ.get("POLO_BROWSER_PATH") or None
        )
        cls.url = f"http://127.0.0.1:{cls.server.server_port}/#strategy-sec"

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()

    def setUp(self):
        self.page = self.browser.new_page(viewport={"width": 1280, "height": 1000})
        self.errors = []
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))
        # The tactics board is local and must not require external embeds/fonts.
        self.page.route("**/*", lambda route: route.continue_()
                        if route.request.url.startswith("http://127.0.0.1:")
                        else route.abort())
        self.page.goto(self.url)
        self.page.locator("#simulator").scroll_into_view_if_needed()

    def tearDown(self):
        self.page.close()
        self.assertEqual(self.errors, [])

    def position(self, marker="#sim-blue-1"):
        return self.page.locator(marker).get_attribute("transform")

    def pitch_point(self, x, y):
        return self.page.locator("#sim-pitch").evaluate(
            """(svg, point) => {
                svg.scrollIntoView({block: "center", behavior: "instant"});
                const p = new DOMPoint(...point).matrixTransform(svg.getScreenCTM());
                return {x: p.x, y: p.y};
            }""", [x, y]
        )

    def drag(self, start, end):
        self.page.mouse.move(start["x"], start["y"])
        self.page.mouse.down()
        self.page.mouse.move(end["x"], end["y"], steps=12)
        self.page.mouse.up()

    def route(self, marker="#sim-blue-1"):
        self.page.locator('[data-tool="route"]').click()
        self.page.locator(marker).focus()
        self.page.keyboard.press("Shift+ArrowRight")
        self.page.keyboard.press("Shift+ArrowDown")

    def test_formats_and_separate_boards(self):
        self.assertEqual(self.page.locator(".sim-marker").count(), 9)
        # 300 x 160 yd grass field rendered at 900 x 480 plus margins.
        self.assertEqual(self.page.locator("#sim-pitch").get_attribute("viewBox"), "0 0 1000 560")
        self.assertIn("300 × 160 YD", self.page.locator("#sim-field").inner_html())
        self.assertEqual(self.page.locator("#sim-entity option").count(), 9)
        self.route()
        grass_route = self.page.locator("#sim-routes").inner_html()
        self.page.locator("#sim-format").select_option("arena")
        self.assertEqual(self.page.locator(".sim-marker").count(), 7)
        self.assertEqual(self.page.locator("#sim-entity option").count(), 7)
        self.assertEqual(self.page.locator("#sim-pitch").get_attribute("viewBox"), "0 0 1000 530")
        self.assertEqual(self.page.locator("#sim-routes path").count(), 0)
        self.route("#sim-red-3")
        self.page.locator("#sim-format").select_option("grass")
        self.assertEqual(self.page.locator("#sim-routes").inner_html(), grass_route)

    def test_drag_routes_annotations_and_undo(self):
        start = self.position()
        self.drag(self.pitch_point(437, 184), self.pitch_point(650, 310))
        moved = self.position()
        self.assertNotEqual(start, moved)
        self.page.locator("#sim-undo").click()
        self.assertEqual(self.position(), start)
        self.page.locator('[data-tool="route"]').click()
        self.drag(self.pitch_point(437, 184), self.pitch_point(700, 160))
        self.assertEqual(self.page.locator("#sim-routes path").count(), 1)
        self.page.locator('[data-tool="arrow"]').click()
        self.drag(self.pitch_point(200, 400), self.pitch_point(650, 400))
        self.assertEqual(self.page.locator("#sim-routes path").count(), 2)
        self.page.locator("#sim-clear").click()
        self.assertEqual(self.page.locator("#sim-routes path").count(), 0)
        self.page.locator("#sim-undo").click()
        self.assertEqual(self.page.locator("#sim-routes path").count(), 2)
        self.page.locator("#sim-clear-route").click()
        self.assertEqual(self.page.locator("#sim-routes path").count(), 1)
        self.assertTrue(self.page.locator("#sim-play").is_disabled())

    def test_keyboard_playback_pause_scrub_and_reset(self):
        start = self.position()
        ball_start = self.position("#sim-ball")
        self.route()
        self.route("#sim-ball")
        self.page.locator("#sim-duration").select_option("4")
        self.page.locator("#sim-play").click()
        self.page.wait_for_function("Number(document.querySelector('#sim-progress').value) > 40")
        self.assertNotEqual(self.position(), start)
        self.assertNotEqual(self.position("#sim-ball"), ball_start)
        self.page.locator("#sim-play").click()
        paused = self.position()
        self.page.wait_for_timeout(100)
        self.assertEqual(self.position(), paused)
        self.page.locator("#sim-progress").fill("1000")
        end = self.position()
        self.assertNotEqual(start, end)
        self.assertEqual(self.page.locator("#sim-play").inner_text(), "Replay")
        self.page.locator("#sim-play").click()
        self.page.wait_for_function("Number(document.querySelector('#sim-progress').value) < 500")
        self.page.locator("#sim-progress").fill("990")
        self.page.locator("#sim-play").click()
        self.page.wait_for_function("document.querySelector('#sim-play').textContent === 'Replay'")
        self.assertEqual(self.position(), end)
        self.page.locator("#sim-rewind").click()
        self.assertEqual(self.position(), start)
        self.page.locator("#sim-reset").click()
        self.assertEqual(self.page.locator("#sim-routes path").count(), 0)
        self.page.locator("#sim-undo").click()
        self.assertEqual(self.page.locator("#sim-routes path").count(), 2)
        self.page.reload()
        self.assertEqual(self.page.locator("#sim-routes path").count(), 0)

    def test_bounds_and_editing_after_scrub(self):
        self.route()
        self.page.locator("#sim-progress").fill("500")
        self.page.locator('[data-tool="move"]').click()
        self.page.locator("#sim-blue-1").focus()
        self.page.keyboard.press("ArrowRight")
        self.assertEqual(self.page.locator("#sim-progress").input_value(), "0")
        self.assertEqual(self.position(), "translate(446 184)")
        for _ in range(25):
            self.page.keyboard.press("Shift+ArrowLeft")
        self.assertEqual(self.position(), "translate(72.5 184)")
        self.assertEqual(self.page.locator("#sim-routes path").count(), 1)

    def test_mobile_touch_and_layout(self):
        self.page.close()
        context = self.browser.new_context(
            viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True
        )
        self.page = context.new_page()
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))
        self.page.route("**/*", lambda route: route.continue_()
                        if route.request.url.startswith("http://127.0.0.1:")
                        else route.abort())
        self.page.goto(self.url)
        self.page.locator('[data-tool="route"]').tap()
        self.page.locator("#sim-entity").select_option("ball")
        point = self.pitch_point(700, 350)
        self.page.touchscreen.tap(point["x"], point["y"])
        self.assertEqual(self.page.locator("#sim-routes path").count(), 1)
        self.assertFalse(self.page.evaluate(
            "document.documentElement.scrollWidth > innerWidth"
        ))
        self.page.locator("#sim-format").select_option("arena")
        self.assertEqual(self.page.locator(".sim-marker").count(), 7)
        context.close()


if __name__ == "__main__":
    unittest.main()
