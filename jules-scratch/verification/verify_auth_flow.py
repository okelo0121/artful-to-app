from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()

    # Sign up
    page.goto("http://localhost:8080/signup")
    page.fill('input[id="email"]', "test@example.com")
    page.fill('input[id="password"]', "password")
    page.fill('input[id="confirm-password"]', "password")
    page.click('button[type="submit"]')
    page.wait_for_url("http://localhost:8080/")
    page.screenshot(path="jules-scratch/verification/signed_in.png")

    # Log out
    page.click("text=Logout")
    page.wait_for_selector("text=Login")
    page.screenshot(path="jules-scratch/verification/logged_out.png")

    # Log in
    page.click("text=Login")
    page.wait_for_url("http://localhost:8080/login")
    page.fill('input[id="email"]', "test@example.com")
    page.fill('input[id="password"]', "password")
    page.click('button[type="submit"]')
    page.wait_for_url("http://localhost:8080/")
    page.screenshot(path="jules-scratch/verification/logged_in.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
