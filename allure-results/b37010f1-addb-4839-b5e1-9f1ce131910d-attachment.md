# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: FileUpload.spec.ts >> file upload with drag and drop
- Location: tests\FileUpload.spec.ts:24:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - generic [ref=e7]:
      - generic:
        - generic:
          - generic:
            - button [ref=e8] [cursor=pointer]
            - textbox "Search..." [ref=e9]
        - link "pinterest" [ref=e10] [cursor=pointer]:
          - /url: https://in.pinterest.com/globalsqa/
        - link "twitter" [ref=e11] [cursor=pointer]:
          - /url: https://twitter.com/Global_SQA
        - link "linkedin" [ref=e12] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/globalsqa
        - link "google" [ref=e13] [cursor=pointer]:
          - /url: https://plus.google.com/103761557396023531439/posts
        - link "facebook" [ref=e14] [cursor=pointer]:
          - /url: https://facebook.com/globalsqa
        - generic [ref=e15]: contact@globalsqa.com
    - generic [ref=e19]:
      - link [ref=e22] [cursor=pointer]:
        - /url: https://www.globalsqa.com/
        - img "GlobalSQA" [ref=e23]
      - generic [ref=e24]:
        - list:
          - listitem [ref=e25]:
            - link "About" [ref=e26] [cursor=pointer]:
              - /url: https://www.globalsqa.com/about/
          - listitem [ref=e27]:
            - link "CheatSheets" [ref=e28] [cursor=pointer]:
              - /url: https://www.globalsqa.com/cheatsheets/
          - listitem [ref=e29]:
            - link "Free Ebooks" [ref=e30] [cursor=pointer]:
              - /url: https://www.globalsqa.com/free-ebooks/
          - listitem [ref=e32]:
            - link "Tester’s Hub" [ref=e33] [cursor=pointer]:
              - /url: https://www.globalsqa.com/testers-hub/
            - text:  
          - listitem [ref=e35]:
            - link "Contact Us" [ref=e36] [cursor=pointer]:
              - /url: https://www.globalsqa.com/contact-us/
    - text:    
  - generic [ref=e37]:
    - generic [ref=e41]:
      - generic [ref=e42]:
        - link "Home" [ref=e43] [cursor=pointer]:
          - /url: https://www.globalsqa.com/
        - link "Demo Testing Site" [ref=e45] [cursor=pointer]:
          - /url: https://www.globalsqa.com/demo-site/
        - link "Drag And Drop" [ref=e47] [cursor=pointer]:
          - /url: https://www.globalsqa.com/demo-site/draganddrop/
      - heading "Drag And Drop" [level=1] [ref=e50]
    - generic [ref=e53]:
      - generic [ref=e54]:
        - generic [ref=e55]:
          - heading "Interaction" [level=4] [ref=e56]
          - list [ref=e58]:
            - listitem [ref=e59]:
              - link "Sortable" [ref=e60] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/sorting/
            - listitem [ref=e62]:
              - link "Drag And Drop" [ref=e63] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/draganddrop/
            - listitem [ref=e65]:
              - link "Select Elements" [ref=e66] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/select-elements/
            - listitem [ref=e68]:
              - link "Draggable Boxes" [ref=e69] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/draggableboxes/
            - listitem [ref=e71]:
              - link "DropDown Menu" [ref=e72] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/select-dropdown-menu/
        - generic [ref=e74]:
          - heading "Widgets" [level=4] [ref=e75]
          - list [ref=e77]:
            - listitem [ref=e78]:
              - link "Tooltip" [ref=e79] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/tooltip/
            - listitem [ref=e81]:
              - link "Sliders" [ref=e82] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/sliders/
            - listitem [ref=e84]:
              - link "Spinner" [ref=e85] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/spinner/
            - listitem [ref=e87]:
              - link "DatePicker" [ref=e88] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/datepicker/
            - listitem [ref=e90]:
              - link "Progress Bar" [ref=e91] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/progress-bar/
            - listitem [ref=e93]:
              - link "Dialog Boxes" [ref=e94] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/dialog-boxes/
            - listitem [ref=e96]:
              - link "Auto Complete" [ref=e97] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/auto-complete/
            - listitem [ref=e99]:
              - link "Accordion And Tabs" [ref=e100] [cursor=pointer]:
                - /url: https://www.globalsqa.com/demo-site/accordion-and-tabs/
        - iframe [ref=e103]
        - generic [ref=e106]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e108]: Discover more
          - link "QA testing demos" [ref=e109] [cursor=pointer]
          - link "Drag and drop" [ref=e114] [cursor=pointer]
          - link "Software testing resources" [ref=e119] [cursor=pointer]
          - link "Free ebooks" [ref=e124] [cursor=pointer]
          - link "Cheat sheets" [ref=e129] [cursor=pointer]
          - link "Learn to Code" [ref=e134] [cursor=pointer]
          - link "Draggable boxes" [ref=e139] [cursor=pointer]
          - link "Dropdown menu" [ref=e144] [cursor=pointer]
        - iframe [ref=e150]
      - generic [ref=e152]:
        - list [ref=e153]:
          - tab "Photo Manager" [ref=e154] [cursor=pointer]
          - tab "Accepted Elements" [ref=e155] [cursor=pointer]
          - tab "Propagation" [ref=e156] [cursor=pointer]
        - paragraph [ref=e159]:
          - iframe [ref=e160]:
            - generic [ref=f5e1]:
              - generic [ref=f5e2]:
                - list [ref=f5e3]:
                  - listitem [ref=f5e4]:
                    - heading "High Tatras" [level=5] [ref=f5e5]
                    - img "The peaks of High Tatras" [ref=f5e6]
                    - link "View larger" [ref=f5e7] [cursor=pointer]:
                      - /url: images/high_tatras.jpg
                    - link "Delete image" [ref=f5e8] [cursor=pointer]:
                      - /url: link/to/trash/script/when/we/have/js/off
                  - listitem [ref=f5e9]:
                    - heading "High Tatras 2" [level=5] [ref=f5e10]
                    - img "The chalet at the Green mountain lake" [ref=f5e11]
                    - link "View larger" [ref=f5e12] [cursor=pointer]:
                      - /url: images/high_tatras2.jpg
                    - link "Delete image" [ref=f5e13] [cursor=pointer]:
                      - /url: link/to/trash/script/when/we/have/js/off
                  - listitem [ref=f5e14]:
                    - heading "High Tatras 3" [level=5] [ref=f5e15]
                    - img "Planning the ascent" [ref=f5e16]
                    - link "View larger" [ref=f5e17] [cursor=pointer]:
                      - /url: images/high_tatras3.jpg
                    - link "Delete image" [ref=f5e18] [cursor=pointer]:
                      - /url: link/to/trash/script/when/we/have/js/off
                  - listitem [ref=f5e19]:
                    - heading "High Tatras 4" [level=5] [ref=f5e20]
                    - img "On top of Kozi kopka" [ref=f5e21]
                    - link "View larger" [ref=f5e22] [cursor=pointer]:
                      - /url: images/high_tatras4.jpg
                    - link "Delete image" [ref=f5e23] [cursor=pointer]:
                      - /url: link/to/trash/script/when/we/have/js/off
                - heading "Trash Trash" [level=4] [ref=f5e25]:
                  - generic [ref=f5e26]: Trash
                  - text: Trash
              - generic [ref=f5e27]:
                - paragraph [ref=f5e28]: You can delete an image either by dragging it to the Trash or by clicking the trash icon.
                - paragraph [ref=f5e29]: You can "recycle" an image by dragging it back to the gallery or by clicking the recycle icon.
                - paragraph [ref=f5e30]: You can view larger image by clicking the zoom icon. Selenium Practice dialog widget is used for the modal window.
          - insertion [ref=e161]
  - generic:
    - insertion:
      - iframe [ref=e163]
  - generic [ref=e164]:
    - generic [ref=e166]:
      - generic [ref=e167]:
        - heading "Footer Widget Area 1" [level=3] [ref=e168]
        - paragraph [ref=e169]:
          - link "Assign a widget to this area now." [ref=e170] [cursor=pointer]:
            - /url: https://www.globalsqa.com/wp-admin/widgets.php
      - generic [ref=e171]:
        - heading "Footer Widget Area 2" [level=3] [ref=e172]
        - paragraph [ref=e173]:
          - link "Assign a widget to this area now." [ref=e174] [cursor=pointer]:
            - /url: https://www.globalsqa.com/wp-admin/widgets.php
      - generic [ref=e175]:
        - heading "Footer Widget Area 3" [level=3] [ref=e176]
        - paragraph [ref=e177]:
          - link "Assign a widget to this area now." [ref=e178] [cursor=pointer]:
            - /url: https://www.globalsqa.com/wp-admin/widgets.php
      - generic [ref=e179]:
        - heading "Footer Widget Area 4" [level=3] [ref=e180]
        - paragraph [ref=e181]:
          - link "Assign a widget to this area now." [ref=e182] [cursor=pointer]:
            - /url: https://www.globalsqa.com/wp-admin/widgets.php
    - generic [ref=e187]:
      - link "pinterest" [ref=e188] [cursor=pointer]:
        - /url: https://in.pinterest.com/globalsqa/
      - link "twitter" [ref=e189] [cursor=pointer]:
        - /url: https://twitter.com/Global_SQA
      - link "linkedin" [ref=e190] [cursor=pointer]:
        - /url: https://www.linkedin.com/company/globalsqa
      - link "google" [ref=e191] [cursor=pointer]:
        - /url: https://plus.google.com/103761557396023531439/posts
      - link "facebook" [ref=e192] [cursor=pointer]:
        - /url: https://facebook.com/globalsqa
      - generic [ref=e193]:
        - text: "Website Designed & Developed by :"
        - link "GlobalSQA" [ref=e194] [cursor=pointer]:
          - /url: https://www.globalsqa.com
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test('file upload', async({page}) =>{
  4  |  await page.goto('https://cgi-lib.berkeley.edu/ex/fup.html');
  5  | 
  6  |  const fileUploadInput = await page.locator("input[name='upfile']");
  7  |  expect(await fileUploadInput.isVisible()).toBeTruthy();
  8  | await page.waitForTimeout(6000);
  9  |  fileUploadInput.setInputFiles('fileUpload.txt');
  10 | await page.waitForTimeout(6000);
  11 | await page.locator("input[value='Press']").click();
  12 | await page.waitForSelector("p:nth-child(2)");
  13 | expect(await page.locator("p:nth-child(2)").textContent()).toContain("You've uploaded a file.");
  14 | await page.waitForTimeout(3000);
  15 | //deselect the file after upload
  16 | //Go back to the file upload page
  17 | await page.goBack();
  18 | await fileUploadInput.setInputFiles([]);
  19 | await page.waitForTimeout(3000);
  20 | //await page.pause();
  21 | 
  22 | })
  23 | 
  24 | test('file upload with drag and drop', async({page}) =>{
  25 | 
  26 |     await page.goto('https://www.globalsqa.com/demo-site/draganddrop/');
  27 |     await page.waitForTimeout(3000);
  28 |     const frame = await page.frameLocator("iframe[class='demo-frame lazyloaded']");
  29 |     const fileUploadInput = await frame.locator("input[type='file']");
> 30 |     expect(await fileUploadInput.isVisible()).toBeTruthy();
     |                                               ^ Error: expect(received).toBeTruthy()
  31 |     await page.waitForTimeout(3000);
  32 |     await fileUploadInput.setInputFiles('fileUpload.txt');
  33 |     await page.waitForTimeout(9000);
  34 |     //await page.pause();       
  35 | })
  36 | 
```