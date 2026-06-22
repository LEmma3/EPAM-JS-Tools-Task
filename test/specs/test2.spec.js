const LoginPage = require('../pageobjects/loginPage.js');

const chai = require('chai');

const expect = chai.expect;
const assert = chai.assert;
const should = chai.should();

describe('Invalid Login Feature', () => {

    it('should stay on login page when invalid credentials are submitted', async () => {
        await LoginPage.open();
        await LoginPage.login('email@email.com', 'wrongpassword');
        await browser.pause(1000);

        assert.equal(await browser.getUrl(), 'https://practicesoftwaretesting.com/auth/login');
    });

    it('should display an error message for invalid login', async () => {
        const errorText = await LoginPage.errorMessage.getText();

        expect(errorText).to.include('Invalid email or password');
        errorText.should.contain('Invalid email or password');
    });

});