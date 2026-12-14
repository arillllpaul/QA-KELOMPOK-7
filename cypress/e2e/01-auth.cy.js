describe('Modul Autentikasi - Practice Software Testing (Toolshop)', () => {
  const timestamp = Date.now();
  const newUserEmail = `amiril.qa.${timestamp}@example.com`;
  const newUserPassword = 'PasswordKuat@2026!';

  const defaultEmail = 'customer@practicesoftwaretesting.com';
  const defaultPassword = 'welcome01';

  it('TC-01: Registrasi akun pelanggan baru dengan data lengkap (Positif)', () => {
    cy.intercept('POST', '**/*register*').as('registerRequest');

    cy.visit('/auth/register');

    cy.get('[data-test="first-name"]').clear().type('Amiril');
    cy.get('[data-test="last-name"]').clear().type('Rohman');
    cy.get('[data-test="dob"]').clear().type('2000-05-15');
    cy.get('[data-test="street"]').clear().type('Jl. Sidodadi Timur');
    cy.get('[data-test="house_number"], [data-test="house-number"], #house_number, [formcontrolname="house_number"]')
      .first()
      .clear()
      .type('24');
    cy.get('[data-test="postal_code"]').clear().type('50125');
    cy.get('[data-test="city"]').clear().type('Semarang');
    cy.get('[data-test="state"]').clear().type('Jawa Tengah');
    cy.get('[data-test="country"]').select('ID');
    cy.get('[data-test="phone"]').clear().type('081234567890');
    cy.get('[data-test="email"]').clear().type(newUserEmail);
    cy.get('[data-test="password"]').clear().type(newUserPassword).blur();

    cy.get('[data-test="register-submit"]').click();

    cy.wait('@registerRequest', { timeout: 10000 })
      .its('response.statusCode')
      .should('eq', 201);
    cy.url({ timeout: 10000 }).should('include', '/auth/login');
    cy.screenshot('TC-01-registrasi-berhasil');
  });

  it('TC-02: Login menggunakan kredensial akun yang valid (Positif)', () => {
    cy.visit('/auth/login');

    cy.get('[data-test="email"]').type(defaultEmail);
    cy.get('[data-test="password"]').type(defaultPassword);
    cy.get('[data-test="login-submit"]').click();

    cy.url({ timeout: 10000 }).should('include', '/account');
    cy.get('[data-test="nav-menu"]').should('be.visible');
    cy.screenshot('TC-02-login-valid');
  });

  it('TC-03: Login menggunakan kata sandi yang salah (Negatif)', () => {
    cy.visit('/auth/login');

    cy.get('[data-test="email"]').type(defaultEmail);
    cy.get('[data-test="password"]').type('PasswordSalah123!');
    cy.get('[data-test="login-submit"]').click();

    cy.url().should('include', '/auth/login');
    cy.get('[data-test="login-error"]')
      .should('be.visible')
      .and('contain.text', 'Invalid email or password');
    cy.screenshot('TC-03-login-password-salah');
  });

  it('TC-04: Logout dari akun yang sedang login (Positif)', () => {
    cy.visit('/auth/login');
    cy.get('[data-test="email"]').type(defaultEmail);
    cy.get('[data-test="password"]').type(defaultPassword);
    cy.get('[data-test="login-submit"]').click();
    cy.url({ timeout: 10000 }).should('include', '/account');

    cy.get('[data-test="nav-menu"]').click();
    cy.get('[data-test="nav-sign-out"]').click();

    cy.url({ timeout: 10000 }).should('include', '/auth/login');
    cy.get('[data-test="nav-sign-in"]').should('be.visible');
    cy.screenshot('TC-04-logout-berhasil');
  });
});
