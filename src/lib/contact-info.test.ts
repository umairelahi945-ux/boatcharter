import { strict as assert } from "node:assert";
import { describe, it } from "node:test";

import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF, BUSINESS_WHATSAPP_HREF } from "./contact-info";

describe("business contact number", () => {
  it("uses the requested phone number", () => {
    assert.equal(BUSINESS_PHONE_DISPLAY, "+1 607 225 8363");
  });

  it("calls the requested phone number", () => {
    assert.equal(BUSINESS_PHONE_HREF, "tel:+16072258363");
  });

  it("opens WhatsApp for the requested phone number", () => {
    assert.equal(BUSINESS_WHATSAPP_HREF, "https://wa.me/16072258363");
  });
});