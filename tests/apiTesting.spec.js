const {test, expect, request}= require('@playwright/test');

const loginPayload={userEmail: "nagasree24@gmail.com", userPassword: "Nagasree@24"}

let token;

test.beforeAll(async()=>
{
const apiContext= await request.newContext();
const loginResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
{
data:loginPayload
})

expect(loginResponse.ok()).toBeTruthy();
const loginResponseJson= await loginResponse.json();
token=loginResponseJson.token;
console.log(token);

});

	test('Extracting first item text from the website', async({page})=>			
	{			
	await page.addInitScript(value=>{
		window.localStorage.setItem('token',value);
	},token);
	const productName="ZARA COAT 3"
	await page.goto("https://rahulshettyacademy.com/client");		
	await page.waitForLoadState('networkidle');			
	await page.locator(".card-body").first().waitFor();			
	const product= await page.locator(".card-body")			
	const count=await product.count();			
	for(let i=0; i< count; i++)			
	{			
	if(await product.nth(i).locator("b").textContent()=== productName)			
	{			
	await product.nth(i).locator("text= Add To Cart").click();			
	break;			
	}			
	}			
	await page.locator("[routerlink*='cart']").click();			
	await page.locator("div li").first().waitFor();			
	const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();			
	await expect(bool).toBeTruthy();			
	await page.locator("text=Checkout").first().click();			
	//await page.locator("[type='text'].input").fill("abc");			
	// await page.locator("text=Name on Card ").fill("SBI");			
	//const date= await page.locator("select.input").first();			
	//await date.selectOption("27")			
	await page.getByPlaceholder("Select Country").pressSequentially("Ind",{delay:150});			
	const dropdown= await page.locator(".ta-results");			
	await dropdown.waitFor();			
	const optionsCount= await dropdown.locator("[type='button']").count();			
	for(let i=0;i<optionsCount;i++)			
	{			
	const text= await dropdown.locator("[type='button']").nth(i).textContent();			
	if(text===' India')			
	{			
	await dropdown.locator("[type='button']").nth(i).click();			
	break;			
	}			
	}						
	await page.locator("text=Place Order ").click();			
	//await page.pause();			
	await expect (page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");			
	const orderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();			
	console.log(orderId);			
	await page.locator("button[routerlink*='myorders']").click();			
	await page.locator("tbody").waitFor();			
	const rows=await page.locator("tbody tr");			
	for(let i=0; i< await rows.count;i++)			
	{			
	const orderIdInOrders= await rows.nth(i).locator("th").textContent();			
	if(orderId.includes(orderIdInOrders))			
	{			
	await rows.nth(i).locator("button").first().click();			
	}			
	}			
	});			
	