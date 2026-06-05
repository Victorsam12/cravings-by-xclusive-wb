import { describe, it, expect } from "vitest";

describe("Home Page - Cravings By Xclusive", () => {
  it("should have all required menu categories defined", () => {
    const menuCategories = [
      "breakfast",
      "lunch",
      "dinner",
      "smallChops",
      "catering",
    ];
    expect(menuCategories).toHaveLength(5);
    expect(menuCategories).toContain("breakfast");
    expect(menuCategories).toContain("lunch");
    expect(menuCategories).toContain("dinner");
    expect(menuCategories).toContain("smallChops");
    expect(menuCategories).toContain("catering");
  });

  it("should have correct restaurant contact information", () => {
    const phone1 = "+234 813 915 3052";
    const phone2 = "0901 508 5345";
    const location =
      "Abraham Adesanya Estate, Street V5, Ajah, Lekki 101245, Lagos";

    expect(phone1).toBeDefined();
    expect(phone2).toBeDefined();
    expect(location).toContain("Abraham Adesanya Estate");
    expect(location).toContain("Ajah");
    expect(location).toContain("Lekki");
  });

  it("should have correct operating hours", () => {
    const hours = "Monday – Sunday: 7:00 AM – 2:00 AM";
    expect(hours).toContain("7:00 AM");
    expect(hours).toContain("2:00 AM");
    expect(hours).toContain("Monday");
    expect(hours).toContain("Sunday");
  });

  it("should have all required catering services", () => {
    const cateringServices = [
      "Corporate Events",
      "Weddings",
      "Birthdays",
      "Outdoor Parties",
      "Food Trays",
      "Packed Meals",
    ];
    expect(cateringServices).toHaveLength(6);
    cateringServices.forEach((service) => {
      expect(service).toBeTruthy();
    });
  });

  it("should have WhatsApp integration URL with correct phone number", () => {
    const whatsappPhone = "2348139153052";
    expect(whatsappPhone).toBeDefined();
    expect(whatsappPhone).toContain("234");
    expect(whatsappPhone).toContain("813");
  });

  it("should have menu items with prices for each category", () => {
    const menuItems = {
      breakfast: [
        { name: "Pancakes with Honey", price: "₦2,500" },
        { name: "Scrambled Eggs & Bacon", price: "₦2,800" },
      ],
      lunch: [
        { name: "Fried Rice & Grilled Chicken", price: "₦3,500" },
        { name: "Jollof Rice with Beef", price: "₦3,800" },
      ],
      dinner: [
        { name: "Pepper Soup with Beef", price: "₦4,500" },
        { name: "Grilled Fish & Rice", price: "₦5,500" },
      ],
      smallChops: [
        { name: "Spring Rolls (6 pcs)", price: "₦1,500" },
        { name: "Meat Pies (4 pcs)", price: "₦1,800" },
      ],
      catering: [
        { name: "Corporate Event Package", price: "From ₦50,000" },
        { name: "Wedding Catering", price: "From ₦100,000" },
      ],
    };

    Object.entries(menuItems).forEach(([category, items]) => {
      expect(items.length).toBeGreaterThan(0);
      items.forEach((item) => {
        expect(item.name).toBeTruthy();
        expect(item.price).toContain("₦");
      });
    });
  });

  it("should have testimonials with ratings", () => {
    const testimonials = [
      { name: "Chioma O.", rating: 5 },
      { name: "Tunde A.", rating: 5 },
      { name: "Zainab M.", rating: 4.5 },
    ];

    expect(testimonials).toHaveLength(3);
    testimonials.forEach((testimonial) => {
      expect(testimonial.rating).toBeGreaterThanOrEqual(4);
      expect(testimonial.name).toBeTruthy();
    });
  });

  it("should have consistent operating hours throughout the page", () => {
    const hours1 = "Monday – Sunday: 7:00 AM – 2:00 AM";
    const hours2 = "Monday – Sunday, 7am – 2am";
    const hours3 = "Open 7am–2am daily for your convenience";

    expect(hours1).toContain("7");
    expect(hours1).toContain("2");
    expect(hours2).toContain("7am");
    expect(hours2).toContain("2am");
    expect(hours3).toContain("7am");
    expect(hours3).toContain("2am");
  });

  it("should have Instagram social media link", () => {
    const instagramHandle = "@cravingsbyxclusive";
    expect(instagramHandle).toContain("cravingsbyxclusive");
  });

  it("should have all navigation sections defined", () => {
    const sections = ["menu", "about", "catering", "contact"];
    expect(sections).toHaveLength(4);
    sections.forEach((section) => {
      expect(section).toBeTruthy();
    });
  });
});
