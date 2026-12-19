from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as api:
    b=api.chromium.launch(headless=True)
    page=b.new_page(viewport={'width':1280,'height':800})
    errors=[]
    page.on('pageerror',lambda x:errors.append(str(x)))
    page.goto(Path('index.html').resolve().as_uri())
    page.wait_for_timeout(200)
    def pos(x,y):
        return page.evaluate('([x,y])=>[x*scale+ox,y*scale+oy+canvas.getBoundingClientRect().top]',[x,y])
    page.mouse.click(*pos(1120,320),button='right')
    page.wait_for_timeout(850)
    assert page.evaluate('hit')>=1
    page.keyboard.press('s')
    page.mouse.move(*pos(850,420))
    page.keyboard.down('e')
    page.mouse.move(*pos(1120,320))
    page.keyboard.up('e')
    page.wait_for_timeout(100)
    assert page.evaluate('hit')>=2
    page.select_option('#mode',index=1)
    page.evaluate('for(let i=0;i<420;i++)tick(1/120)')
    assert page.evaluate('taken')==1
    page.keyboard.press('r')
    page.keyboard.press('Space')
    assert page.evaluate('paused && hit===0 && taken===0')
    assert not errors,errors
    print('PASS')
    b.close()
