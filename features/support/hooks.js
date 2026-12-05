const { Before,After,BeforeStep,AfterStep,Status  } = require("@cucumber/cucumber");
const { POManager } = require("../../tests/PageObjects/POManager");
const { chromium } = require('@playwright/test');
    
Before(async function()
{
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.poManager = new POManager(this.page);
});

After(async function()
{
   
});

BeforeStep( function () {
  // This hook will be executed before all steps in a scenario with tag @foo
})

AfterStep( async function ({ result }) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
  await  this.page.screenshot({path:'screenshot1.png'});
  }});