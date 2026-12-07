# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Frames.spec.ts >> Frames Test
- Location: tests\Frames.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.inputValue: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('iframe[name=\'mytext3\']').contentFrame().locator('input[name=\'mytext3\']')

```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('iframe[name=\'mytext3\']').contentFrame().locator('input[name=\'mytext3\']')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - iframe [active] [ref=e2]:
    - generic [ref=f1e2]:
      - text: Frame Test Page
      - generic [ref=f1e5]:
        - textbox [active] [ref=f1e6]: Welcome to Frame 1
        - text: Frame1
  - generic [ref=e3]:
    - iframe [ref=e4]:
      - generic [ref=f2e3]:
        - textbox [ref=f2e4]
        - text: Frame2
    - iframe [ref=e5]:
      - generic [ref=f3e1]:
        - generic [ref=f3e3]:
          - textbox [ref=f3e4]
          - text: Frame3
        - generic [ref=f3e5]:
          - paragraph [ref=f3e6]: "iframe inside frame:"
          - iframe [ref=f3e7]:
            - generic [ref=f6e2]:
              - generic [ref=f6e5]:
                - generic [ref=f6e6]:
                  - generic [ref=f6e8]:
                    - generic [ref=f6e10]:
                      - heading "Form Filling Demo Page" [level=1] [ref=f6e12]
                      - generic [ref=f6e13]: Form-filling and web testing with UI.Vision Selenium IDE++ commands.
                    - generic [ref=f6e17]:
                      - link "Sign in to Google" [ref=f6e18] [cursor=pointer]:
                        - /url: https://accounts.google.com/Login?continue=https%3A%2F%2Fdocs.google.com%2Fforms%2Fd%2Fe%2F1FAIpQLSf5WiH3jEQApYku0Rl_nreU6_YMuLKAH5ffHuASyykQSIBjmg%2Fviewform%3Ffbzx%3D4982184001817854069
                      - text: to save your progress.
                      - button "Learn more" [ref=f6e19] [cursor=pointer]
                  - list [ref=f6e20]:
                    - listitem [ref=f6e21]:
                      - generic [ref=f6e23]:
                        - heading "Let's start with multiple choice." [level=3] [ref=f6e26]
                        - radiogroup "Let's start with multiple choice." [ref=f6e30]:
                          - generic [ref=f6e31]:
                            - generic [ref=f6e34]:
                              - radio "Hi, I am the UI.Vision IDE" [ref=f6e36] [cursor=pointer]
                              - generic [ref=f6e39]: Hi, I am the UI.Vision IDE
                            - generic [ref=f6e44]:
                              - radio "I am a human" [ref=f6e46] [cursor=pointer]
                              - generic [ref=f6e49]: I am a human
                            - generic [ref=f6e52]:
                              - generic [ref=f6e54]:
                                - radio [ref=f6e56] [cursor=pointer]
                                - generic [ref=f6e59]: "Other:"
                              - textbox "Other response" [ref=f6e67]
                    - listitem [ref=f6e69]:
                      - generic [ref=f6e71]:
                        - heading "How do you plan to use the software?" [level=3] [ref=f6e74]
                        - list "How do you plan to use the software?" [ref=f6e77]:
                          - listitem [ref=f6e78]:
                            - generic [ref=f6e80]:
                              - checkbox "Web Testing" [ref=f6e81] [cursor=pointer]
                              - generic [ref=f6e84]: Web Testing
                          - listitem [ref=f6e87]:
                            - generic [ref=f6e89]:
                              - checkbox "Form Autofilling" [ref=f6e90] [cursor=pointer]
                              - generic [ref=f6e93]: Form Autofilling
                          - listitem [ref=f6e96]:
                            - generic [ref=f6e98]:
                              - checkbox "General Web Automation" [ref=f6e99] [cursor=pointer]
                              - generic [ref=f6e102]: General Web Automation
                  - generic [ref=f6e105]:
                    - generic [ref=f6e106]:
                      - button "Next" [ref=f6e108] [cursor=pointer]
                      - generic [ref=f6e112]:
                        - progressbar "Page 1 of 2" [ref=f6e113]
                        - generic [aria-hidden] [ref=f6e115]: Page 1 of 2
                      - button "Clear form" [ref=f6e117] [cursor=pointer]
                    - generic [ref=f6e121]: Never submit passwords through Google Forms.
                - generic [ref=f6e123]:
                  - generic [ref=f6e124]:
                    - link [ref=f6e126] [cursor=pointer]:
                      - /url: //www.google.com/forms/about/?utm_source=product&utm_medium=forms_logo&utm_campaign=forms
                      - img "Google" [ref=f6e127]
                      - text: Forms
                    - generic [ref=f6e128]: This form was created inside a9t9 software GmbH.
                  - button "More" [ref=f6e132] [cursor=pointer]
              - generic [ref=f6e140]:
                - button "help and feedback" [ref=f6e141] [cursor=pointer]
                - tooltip [aria-hidden] [ref=f6e144]: Help and feedback
    - iframe [ref=e6]:
      - generic [ref=f4e3]:
        - textbox [ref=f4e4]
        - text: Frame4
  - iframe [ref=e7]:
    - generic [ref=f5e1]:
      - generic [ref=f5e3]:
        - textbox [ref=f5e4]
        - text: Frame5
      - link "https://a9t9.com" [ref=f5e6] [cursor=pointer]:
        - /url: https://a9t9.com
```

# Test source

```ts
  1  | import {test, expect, Locator, Frame} from '@playwright/test';
  2  | 
  3  | test('Frames Test', async ({page}) => {
  4  | 
  5  |     await page.goto('https://ui.vision/demo/webtest/frames/');
  6  | 
  7  |     //total number of frames
  8  |     const frameCount : number = await page.frames().length;
  9  |     console.log('Total number of frames : ' + frameCount);
  10 | 
  11 |     //Frame : 1  with URL
  12 |      const frame1: Frame | null = page.frame({
  13 |     url: 'https://ui.vision/demo/webtest/frames/frame_1'
  14 |   });
  15 | if(frame1)
  16 | {
  17 |    const textbox1  = frame1.locator("input[name='mytext1']");
  18 |    textbox1.fill("Welcome to Frame 1");
  19 |    await frame1.waitForTimeout(3000);
  20 |    expect(await textbox1.inputValue()).toBe("Welcome to Frame 1");
  21 | }
  22 | else
  23 | {
  24 |     console.log("Frame 1 is not found");
  25 | }
  26 | 
  27 | 
  28 | 
  29 | //Third Frame with Locator
  30 | const frame3 = page.frameLocator("iframe[name='mytext3']");
  31 | if(frame3)
  32 | {
> 33 |     frame3.locator("input[name='mytext3']").fill("Welcome to Frame 3");
     |                                             ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  34 |     await page.waitForTimeout(3000);
  35 |     expect(await frame3.locator("input[name='mytext3']").inputValue()).toBe("Welcome to Frame 3");
  36 | }
  37 | else
  38 | {
  39 |     console.log("Frame 3 is not found");
  40 | }
  41 | 
  42 | //Child frame inside frame 3
  43 | const child3Frame =frame3.frameLocator("input[aria-label='Other response']");
  44 | if(child3Frame)
  45 | {
  46 |     child3Frame.locator("input[aria-label='Other response']").fill("Welcome to Child Frame 3");
  47 |     await page.waitForTimeout(3000);
  48 |     expect(await child3Frame.locator("input[aria-label='Other response']").inputValue()).toBe("Welcome to Child Frame 3");
  49 | }
  50 | else
  51 | {
  52 |     console.log("Child Frame 3 is not found");
  53 | }
  54 | 
  55 | 
  56 | //Second Frame with Locator
  57 | const frame2 = page.frameLocator("input[name='mytext2']");
  58 | if(frame2)
  59 | {
  60 |     frame2.locator("input[name='mytext2']").fill("Welcome to Frame 2");
  61 |     await page.waitForTimeout(3000);
  62 |     expect(await frame2.locator("input[name='mytext2']").inputValue()).toBe("Welcome to Frame 2");
  63 | }
  64 | else
  65 | {
  66 |     console.log("Frame 2 is not found");
  67 | }
  68 | 
  69 | 
  70 | })
```