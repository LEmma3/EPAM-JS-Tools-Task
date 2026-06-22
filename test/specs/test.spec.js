const HomePage = require('../pageobjects/homepage.js');

const chai = require('chai');
const expect = chai.expect;
const assert = chai.assert;
const should = chai.should();

describe('Language change', () => {

    it('should load the Toolshop home page with default language English', async () => {
        await HomePage.open();

        const currentLanguage = await HomePage.getCurrentLanguage();
        expect(currentLanguage).to.include('EN');
    });

    it('should switch the site language from English to Spanish', async () => {
        await HomePage.languageDropdown.click();
        await HomePage.spanishLanguage.click();

        await browser.pause(2000);
    });

    it('should display the site content in Spanish and keep the selected language active', async () => {

        await HomePage.homeTextTranslate.waitForDisplayed();
        const homeText = await HomePage.homeTextTranslate.getText();

        assert.equal(homeText, 'Inicio');

        const selectedLanguage = await HomePage.getCurrentLanguage();
        selectedLanguage.should.include('ES');
    });
});