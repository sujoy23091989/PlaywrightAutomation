import { Page, test,expect,request } from '@playwright/test';
import { LoginPage } from '../Pages/Login';

test('Valid Login Test', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotologinpage('https://www.saucedemo.com/');
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyValidlogin();
});

test('Invalid Login Test', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotologinpage('https://www.saucedemo.com/');
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.verifyInvalidlogin();
});