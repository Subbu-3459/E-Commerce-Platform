package com.example.ecommerce.config;

import com.example.ecommerce.model.Product;
import com.example.ecommerce.model.User;
import com.example.ecommerce.repository.ProductRepository;
import com.example.ecommerce.repository.UserRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DatabaseSeeder implements ApplicationRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    public DatabaseSeeder(UserRepository userRepository, ProductRepository productRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(ApplicationArguments args) throws Exception {
        seedUsers();
        seedProducts();
    }

    private void seedUsers() {
        if (userRepository.count() == 0) {
            // Seed Admin User
            User admin = new User(
                    "admin",
                    passwordEncoder.encode("admin123"),
                    "admin@example.com",
                    "ADMIN"
            );
            userRepository.save(admin);

            // Seed Regular User
            User user = new User(
                    "user",
                    passwordEncoder.encode("user123"),
                    "user@example.com",
                    "USER"
            );
            userRepository.save(user);

            System.out.println("Default users seeded: admin/admin123 and user/user123");
        }
    }

    private void seedProducts() {
        if (productRepository.count() == 0) {
            List<Product> products = Arrays.asList(
                // 1. Electronics
                new Product(
                    "Aero Sound Pro Wireless Headphones",
                    "Noise-cancelling wireless over-ear headphones with 40h battery, high-fidelity sound driver, and soft memory foam earcups.",
                    199.99, 120.00, 4.7, "Electronics",
                    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop", 15
                ),
                new Product(
                    "PixelView 27\" QHD Monitor",
                    "IPS panel, 144Hz refresh rate, HDR400 for stunning visuals, height-adjustable stand, and eye-care blue light filter.",
                    299.99, 180.00, 4.5, "Electronics",
                    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop", 8
                ),
                new Product(
                    "Quantum Charge Power Bank",
                    "20000mAh ultra-compact power bank with 22.5W fast charging, dual USB ports, and LED battery percentage indicator.",
                    39.99, 20.00, 4.3, "Electronics",
                    "https://images.unsplash.com/photo-1609592424109-dd9892f1b177?w=500&auto=format&fit=crop", 50
                ),
                new Product(
                    "VibeCast USB Microphone",
                    "Studio-quality cardioid condenser microphone with tripod stand, pop filter, and gain control for streaming & podcasts.",
                    89.99, 50.00, 4.6, "Electronics",
                    "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500&auto=format&fit=crop", 22
                ),
                new Product(
                    "AeroTab 10.5\" Tablet",
                    "Octa-core tablet with 128GB expandable storage, 2K display, quad speakers, and 7000mAh battery ideal for work and entertainment.",
                    249.99, 150.00, 4.2, "Electronics",
                    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop", 12
                ),

                // 2. Clothing
                new Product(
                    "Classic Wool Trench Coat",
                    "Tailored slim-fit warm woolen blend coat for autumn and winter. Double-breasted design with adjustable belt.",
                    149.99, 80.00, 4.8, "Clothing",
                    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&auto=format&fit=crop", 10
                ),
                new Product(
                    "Retro Canvas Sneakers",
                    "Casual lightweight breathable daily wear canvas shoes. Eco-friendly organic cotton with vulcanized rubber sole.",
                    59.99, 30.00, 4.4, "Clothing",
                    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&auto=format&fit=crop", 25
                ),
                new Product(
                    "BreezeFit Running Shorts",
                    "Quick-dry athletic shorts with built-in mesh liner, zip keys pocket, and reflective safety strip for night runs.",
                    29.99, 15.00, 4.1, "Clothing",
                    "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&auto=format&fit=crop", 40
                ),
                new Product(
                    "Urban Nomad Backpack",
                    "Water-resistant commuter laptop backpack with anti-theft design, USB charging port, and multi-compartment organizers.",
                    79.99, 40.00, 4.6, "Clothing",
                    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop", 30
                ),
                new Product(
                    "Cozy Knit Sweater",
                    "Relaxed fit chunky soft knit pullover sweater for cool days. Made of soft premium cotton yarn.",
                    49.99, 22.00, 4.5, "Clothing",
                    "https://images.unsplash.com/photo-1574164904299-3a102b110380?w=500&auto=format&fit=crop", 18
                ),

                // 3. Home & Kitchen
                new Product(
                    "Barista Express Espresso Machine",
                    "15-bar pump espresso maker with automatic steam wand for latte art. Custom grind amount and temperature settings.",
                    599.99, 350.00, 4.9, "Home & Kitchen",
                    "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=500&auto=format&fit=crop", 5
                ),
                new Product(
                    "PureAir HEPA Air Purifier",
                    "Smart air purifier filtering 99.97% of dust, pollen, pet dander, and smoke. Whisper-quiet night mode operation.",
                    129.99, 70.00, 4.6, "Home & Kitchen",
                    "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop", 14
                ),
                new Product(
                    "GlowLux Smart Table Lamp",
                    "RGB dimmable bedside lamp compatible with Alexa and Google Assistant. Touch control and schedule timers.",
                    34.99, 18.00, 4.3, "Home & Kitchen",
                    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop", 35
                ),
                new Product(
                    "ChefGrade Ceramic Cookware Set",
                    "10-piece nonstick healthy ceramic pots and pans set. Lead-free, cadmium-free, suitable for all stove types.",
                    179.99, 95.00, 4.7, "Home & Kitchen",
                    "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500&auto=format&fit=crop", 8
                ),
                new Product(
                    "ThermaKeep Insulated Tumbler",
                    "Double-walled stainless steel travel mug (40 oz) with straw. Keeps drinks ice cold for 24 hours or hot for 12 hours.",
                    24.99, 10.00, 4.5, "Home & Kitchen",
                    "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop", 60
                ),

                // 4. Books
                new Product(
                    "Designing for Humans",
                    "A complete guide to user experience, ergonomics, human-centered design, and interaction design principles.",
                    19.99, 10.00, 4.8, "Books",
                    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop", 15
                ),
                new Product(
                    "The Clean Code Blueprint",
                    "Best practices for writing readable, maintainable, and robust code with examples in Java, JS, and Python.",
                    24.99, 12.00, 4.9, "Books",
                    "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&auto=format&fit=crop", 20
                ),
                new Product(
                    "Echoes of the Cosmos",
                    "An epic science fiction space odyssey exploring the edge of the galaxy, artificial life, and interstellar civilizations.",
                    14.99, 7.00, 4.2, "Books",
                    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&auto=format&fit=crop", 30
                ),
                new Product(
                    "Mastering Spring Boot 3.x",
                    "In-depth guide to building cloud-native Java microservices, REST APIs, databases integration, and secure deployments.",
                    39.99, 22.00, 4.7, "Books",
                    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500&auto=format&fit=crop", 12
                ),
                new Product(
                    "The Art of Slow Living",
                    "Mindfulness guide on finding peace, purpose, and digital detox, and creating cozy home environments in a fast-paced world.",
                    16.99, 8.00, 4.4, "Books",
                    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500&auto=format&fit=crop", 18
                )
            );
            productRepository.saveAll(products);
            System.out.println("Mock catalog of 20 products seeded successfully.");
        }
    }
}
