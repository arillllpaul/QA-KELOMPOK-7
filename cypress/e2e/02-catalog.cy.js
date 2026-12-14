describe('Modul Katalog, Pencarian & Filter Produk - Practice Software Testing (Toolshop)', () => {
  it('TC-05: Menampilkan daftar katalog produk di halaman utama (Positif)', () => {
    cy.visit('/');

    // Tunggu daftar produk muncul dari API
    cy.get('a[href^="/product/"]', { timeout: 25000 }).should('have.length.greaterThan', 0);

    // Assertion: Pastikan produk pertama terlihat di halaman katalog
    cy.get('a[href^="/product/"]', { timeout: 25000 }).first().should('be.visible');
    cy.screenshot('TC-05-katalog-produk');
  });

  it('TC-06: Mencari produk berdasarkan kata kunci yang valid (Positif)', () => {
    cy.visit('/');

    // Tunggu katalog awal muncul terlebih dahulu
    cy.get('a[href^="/product/"]', { timeout: 25000 }).should('have.length.greaterThan', 0);

    // Masukkan kata kunci pencarian dan klik tombol submit
    cy.get('[data-test="search-query"]', { timeout: 25000 })
      .should('be.visible')
      .clear()
      .type('Hammer');
    cy.get('[data-test="search-submit"]', { timeout: 25000 })
      .should('be.enabled')
      .click();

    // Assertion: Pastikan hasil pencarian muncul dan mengandung kata kunci yang dicari
    cy.get('a[href^="/product/"]', { timeout: 25000 }).should('have.length.greaterThan', 0);
    cy.get('[data-test="product-name"], a[href^="/product/"]', { timeout: 25000 })
      .should('contain.text', 'Hammer');
    cy.screenshot('TC-06-pencarian-produk-valid');
  });

  it('TC-07: Mencari produk dengan kata kunci yang tidak ditemukan (Negatif)', () => {
    cy.visit('/');

    // Tunggu katalog awal muncul terlebih dahulu
    cy.get('a[href^="/product/"]', { timeout: 25000 }).should('have.length.greaterThan', 0);

    // Masukkan kata kunci yang tidak ada di katalog lalu klik submit
    cy.get('[data-test="search-query"]', { timeout: 25000 })
      .should('be.visible')
      .clear()
      .type('ProdukTidakAdaXYZ999');
    cy.get('[data-test="search-submit"]', { timeout: 25000 })
      .should('be.enabled')
      .click();

    // Assertion: Pastikan tidak ada item produk yang tampil atau pesan kosong muncul
    cy.get('body', { timeout: 25000 }).should(($body) => {
      const productLinks = $body.find('a[href^="/product/"]').length;
      const bodyText = $body.text().toLowerCase();
      const hasEmptyMessage =
        bodyText.includes('no products') ||
        bodyText.includes('not found') ||
        bodyText.includes('there are no products');

      expect(productLinks === 0 || hasEmptyMessage).to.be.true;
    });
    cy.screenshot('TC-07-pencarian-produk-tidak-ditemukan');
  });

  it('TC-08: Memfilter produk berdasarkan kategori (Positif)', () => {
    cy.visit('/');

    // Tunggu katalog awal muncul terlebih dahulu
    cy.get('a[href^="/product/"]', { timeout: 25000 }).should('have.length.greaterThan', 0);

    // Pilih filter kategori pertama yang tersedia
    cy.get('input[type="checkbox"][data-test^="category-"]', { timeout: 25000 })
      .first()
      .check({ force: true })
      .should('be.checked');

    // Assertion: Pastikan daftar produk hasil filter tetap tampil
    cy.get('a[href^="/product/"]', { timeout: 25000 }).should('have.length.greaterThan', 0);
    cy.get('a[href^="/product/"]', { timeout: 25000 }).first().should('be.visible');
    cy.screenshot('TC-08-filter-kategori-produk');
  });
});