const{test, expect}=require('@playwright/test')

test('Dropdownvalue', async({page})=>
{
  await page.goto("https://testautomationpractice.blogspot.com/");
 // await page.locator("#colors").selectOption('Blue');
  await page.selectOption('#colors', ['Blue', 'Red', 'yellow']);
  //Assertion1
  // To find the how many options are present using array
  const options=await page.$$('#colors option');
  console.log("Number of options:", options.length)
  // To assert the options
  await expect(options.length).toBe(7);
  //Assertion2
  //To find how many options are present
  const option=await page.locator('#colors option');
  await expect(option).toHaveCount(7);
//To find which options are present in dropdown
  const options2= await page.locator('#colors').textContent();
  await expect(options2.includes('Blue')).toBeTruthy();
});
