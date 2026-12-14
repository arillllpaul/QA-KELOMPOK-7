describe("Modul Detail Produk & Keranjang Belanja - Toolshop", () => {
  it("TC-09: Melihat detail produk dan menambahkannya ke keranjang (Positif)", () => {
    cy.visit("/");

    // Tunggu daftar produk muncul dari API dan klik produk pertama
    cy.get('a[href^="/product/"]', { timeout: 25000 }).first().click();

    // Assertion: Pastikan halaman detail produk terbuka dan tombol Add to cart aktif
    cy.url({ timeout: 25000 }).should("include", "/product/");
    cy.get('[data-test="product-name"], h1', { timeout: 25000 })
      .first()
      .should("be.visible");
    cy.get('[data-test="add-to-cart"]', { timeout: 25000 })
      .should("be.enabled")
      .click();

    // Assertion: Pastikan ikon keranjang di navbar terisi 1 item
    cy.get('[data-test="nav-cart"]', { timeout: 25000 }).should(
      "contain.text",
      "1",
    );
    cy.screenshot("TC-09-tambah-ke-keranjang");
  });

  it("TC-10: Mengubah jumlah (kuantitas) produk di keranjang belanja (Positif)", () => {
    cy.visit("/");
    cy.get('a[href^="/product/"]', { timeout: 25000 }).first().click();
    cy.get('[data-test="add-to-cart"]', { timeout: 25000 })
      .should("be.enabled")
      .click();

    // Tunggu ikon keranjang terisi 1 item sebelum diklik
    cy.get('[data-test="nav-cart"]', { timeout: 25000 })
      .should("contain.text", "1")
      .click();
    cy.url({ timeout: 25000 }).should("include", "/checkout");

    // Ubah jumlah barang menjadi 3 dan tekan Enter
    cy.get('[data-test="product-quantity"]', { timeout: 25000 })
      .clear()
      .type("3{enter}");

    // Assertion: Pastikan input kuantitas bernilai 3 dan ikon keranjang berubah menjadi 3
    cy.get('[data-test="product-quantity"]', { timeout: 25000 }).should(
      "have.value",
      "3",
    );
    cy.get('[data-test="nav-cart"]', { timeout: 25000 }).should(
      "contain.text",
      "3",
    );
    cy.screenshot("TC-10-ubah-kuantitas-keranjang");
  });

  it("TC-11: Menghapus produk dari keranjang belanja (Positif)", () => {
    cy.visit("/");
    cy.get('a[href^="/product/"]', { timeout: 25000 }).first().click();
    cy.get('[data-test="add-to-cart"]', { timeout: 25000 })
      .should("be.enabled")
      .click();

    // Tunggu ikon keranjang terisi 1 item sebelum diklik
    cy.get('[data-test="nav-cart"]', { timeout: 25000 })
      .should("contain.text", "1")
      .click();
    cy.url({ timeout: 25000 }).should("include", "/checkout");

    // Klik tombol hapus (ikon silang merah) pada item di keranjang
    cy.get(".btn-danger", { timeout: 25000 }).first().click();

    // Assertion: Pastikan teks keranjang kosong tampil
    cy.contains("The cart is empty", { timeout: 25000 }).should("be.visible");
    cy.screenshot("TC-11-hapus-produk-keranjang");
  });
});
