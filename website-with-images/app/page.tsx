import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Users, Smartphone, Laptop, Wrench } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="bg-black border-b border-gray-800 py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            AK MicroElectronics
          </h1>
        </div>
      </header>

      {/* Hero Section with Background Image */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-purple-600/30" />
        <img
          src="/broken-smartphone-screens-and-gaming-laptops-repai.jpg"
          alt="Electronics repair background"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative container mx-auto px-4 py-24 text-center">
          <Badge variant="secondary" className="mb-4 bg-blue-600 text-white">
            🔧 Professional Electronics Repair
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold text-balance mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Fix Your Devices Today
          </h2>
          <p className="text-xl text-gray-300 text-pretty mb-8 max-w-2xl mx-auto">
            Expert repair services for smartphones, tablets, gaming laptops, and more. Fast, reliable, and affordable
            solutions for all your tech needs.
          </p>
          
        
      
<div className="flex flex-col sm:flex-row gap-4 justify-center">
  <Button asChild size="lg" className="group bg-blue-600 hover:bg-blue-700">
    <a href="#contact">
      Get Free Quote
      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  </Button>
  <Button asChild variant="outline" size="lg" className="border-gray-600 text-white hover:bg-gray-800 bg-transparent">
    <a href="#services">View Services</a>
  </Button>
</div>
 </div>
  </section>     {/* Services Section with Device Images */}
      <section className="py-24 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Our Repair Services</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Professional repair services for all your favorite devices. We fix it right the first time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="group hover:shadow-lg transition-shadow bg-gray-900 border-gray-700">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 relative">
                <img
                  src="/broken-iphone-screen-with-cracked-display.jpg"
                  alt="Broken iPhone repair"
                  className="rounded-lg shadow-md group-hover:scale-105 transition-transform"
                />
                <div className="absolute -top-2 -right-2 bg-green-500 text-white p-2 rounded-full">
                  <Smartphone className="h-4 w-4" />
                </div>
              </div>
              <CardTitle className="text-white">iPhone Repair</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center text-gray-300">
                Screen replacements, battery issues, water damage, and more. We fix all iPhone models with genuine
                parts.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-shadow bg-gray-900 border-gray-700">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 relative">
                <img
                  src="/broken-android-samsung-phone-with-shattered-screen.jpg"
                  alt="Android phone repair"
                  className="rounded-lg shadow-md group-hover:scale-105 transition-transform"
                />
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white p-2 rounded-full">
                  <Users className="h-4 w-4" />
                </div>
              </div>
              <CardTitle className="text-white">Android Repair</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center text-gray-300">
                Samsung, Google Pixel, OnePlus and more. Expert Android device repair with fast turnaround times.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-shadow bg-gray-900 border-gray-700">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 relative">
                <img
                  src="/gaming-laptop-with-broken-screen-and-keyboard-repa.jpg"
                  alt="Gaming laptop repair"
                  className="rounded-lg shadow-md group-hover:scale-105 transition-transform"
                />
                <div className="absolute -top-2 -right-2 bg-purple-500 text-white p-2 rounded-full">
                  <Laptop className="h-4 w-4" />
                </div>
              </div>
              <CardTitle className="text-white">Gaming Laptop Repair</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center text-gray-300">
                Overheating issues, screen replacements, keyboard repairs, and performance optimization for gaming
                laptops.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Device Gallery Section */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Before & After Gallery</h2>
            <p className="text-xl text-gray-300">
              See the amazing transformations we achieve with our expert repair services
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-4">
              <img
                src="/severely-cracked-iphone-screen-before-repair.jpg"
                alt="Cracked iPhone before repair"
                className="rounded-lg shadow-md hover:shadow-lg transition-shadow w-full h-auto"
              />
              <img
                src="/gaming-laptop-with-broken-hinge-and-screen.jpg"
                alt="Broken gaming laptop"
                className="rounded-lg shadow-md hover:shadow-lg transition-shadow w-full h-auto"
              />
            </div>
            <div className="space-y-4">
              <img
                src="/perfectly-repaired-iphone-with-new-screen.jpg"
                alt="Repaired iPhone"
                className="rounded-lg shadow-md hover:shadow-lg transition-shadow w-full h-auto"
              />
              <img
                src="/android-phone-water-damage-repair-success.jpg"
                alt="Water damage repair"
                className="rounded-lg shadow-md hover:shadow-lg transition-shadow w-full h-auto"
              />
            </div>
            <div className="space-y-4">
              <img
                src="/samsung-galaxy-with-shattered-back-glass.jpg"
                alt="Broken Samsung"
                className="rounded-lg shadow-md hover:shadow-lg transition-shadow w-full h-auto"
              />
              <img
                src="/gaming-laptop-fully-repaired-and-working.jpg"
                alt="Repaired gaming laptop"
                className="rounded-lg shadow-md hover:shadow-lg transition-shadow w-full h-auto"
              />
            </div>
            <div className="space-y-4">
              <img
                src="/tablet-screen-replacement-before-and-after.jpg"
                alt="Tablet repair"
                className="rounded-lg shadow-md hover:shadow-lg transition-shadow w-full h-auto"
              />
              <img
                src="/professional-electronics-repair-tools-and-workspac.jpg"
                alt="Repair workspace"
                className="rounded-lg shadow-md hover:shadow-lg transition-shadow w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action with Background Image */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
        <img
          src="/professional-electronics-repair-shop-with-satisfie.jpg"
          alt="Repair shop background"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Fix Your Device?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Get a free diagnostic and quote today. Most repairs completed within 24 hours with a warranty.
          </p>
          <Button asChild size="lg" variant="secondary" className="group bg-white text-black hover:bg-gray-200">
  <a href="#contact">
    Book Repair Now
    <Wrench className="ml-2 h-4 w-4 transition-transform group-hover:rotate-12" />
  </a>
</Button>  
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="text-2xl font-bold text-blue-400">AK MicroElectronics</div>
          </div>
          <p className="text-gray-400 mb-4">© 2024 AK MicroElectronics. Professional electronics repair services.</p>
<section id="services" className="max-w-6xl mx-auto px-4 py-12 text-left">
  {/* Section Header */}
  <div className="text-center mb-10">
    <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-3">
      Services &amp; Quotes
    </h2>
    <p className="text-gray-300 max-w-2xl mx-auto">
      Pricing is determined on a case-by-case basis depending on the device and repair needed. Call ahead for a free quote or to make an appointment—walk-ins are welcome!
    </p>
  </div>

  {/* 6 Device Repair Cards */}
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 hover:border-blue-500/60 transition-colors">
      <h3 className="text-lg font-semibold text-blue-400 mb-2">iPhone Repair</h3>
      <p className="text-gray-300 text-sm mb-3">
        Screens, batteries, charging ports, cameras, speakers, and water damage diagnostics.
      </p>
      <p className="text-xs text-gray-400">
        <strong className="text-gray-200">Models:</strong> iPhone SE through the latest series.
      </p>
    </div>

    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 hover:border-blue-500/60 transition-colors">
      <h3 className="text-lg font-semibold text-blue-400 mb-2">Samsung Galaxy Repair</h3>
      <p className="text-gray-300 text-sm mb-3">
        Screens, back glass, batteries, charging ports, cameras, speakers, and software fixes.
      </p>
      <p className="text-xs text-gray-400">
        <strong className="text-gray-200">Models:</strong> Galaxy S, A, Note, Z Flip &amp; Z Fold series.
      </p>
    </div>

    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 hover:border-blue-500/60 transition-colors">
      <h3 className="text-lg font-semibold text-blue-400 mb-2">Google Pixel &amp; Android</h3>
      <p className="text-gray-300 text-sm mb-3">
        Display replacements, batteries, charging ports, touchscreens, and performance repairs.
      </p>
      <p className="text-xs text-gray-400">
        <strong className="text-gray-200">Brands:</strong> Google Pixel, OnePlus, Motorola &amp; more.
      </p>
    </div>

    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 hover:border-purple-500/60 transition-colors">
      <h3 className="text-lg font-semibold text-purple-400 mb-2">Game Console Repair</h3>
      <p className="text-gray-300 text-sm mb-3">
        HDMI ports, no-signal issues, overheating, power failures, disc drives &amp; controller fixes.
      </p>
      <p className="text-xs text-gray-400">
        <strong className="text-gray-200">Systems:</strong> PS5, PS4, Xbox Series X/S, Xbox One &amp; Switch.
      </p>
    </div>

    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 hover:border-purple-500/60 transition-colors">
      <h3 className="text-lg font-semibold text-purple-400 mb-2">Tablet &amp; iPad Repair</h3>
      <p className="text-gray-300 text-sm mb-3">
        Cracked glass, LCDs, battery service, charging ports, buttons, and camera repairs.
      </p>
      <p className="text-xs text-gray-400">
        <strong className="text-gray-200">Models:</strong> iPad, iPad Air/Pro/Mini, Galaxy Tab &amp; Surface.
      </p>
    </div>

    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 hover:border-purple-500/60 transition-colors">
      <h3 className="text-lg font-semibold text-purple-400 mb-2">Computer &amp; Laptop Repair</h3>
      <p className="text-gray-300 text-sm mb-3">
        Screen &amp; hinge repair, batteries, diagnostics, virus removal, data recovery &amp; upgrades.
      </p>
      <p className="text-xs text-gray-400">
        <strong className="text-gray-200">Brands:</strong> MacBook, Dell, HP, Lenovo, ASUS, Acer &amp; custom PCs.
      </p>
    </div>
  </div>

  {/* Why Choose Us */}
  <div id="warranty" className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 text-center">
    <div className="bg-gray-900/70 border border-gray-800 rounded-lg p-4">
      <p className="text-blue-400 font-semibold text-sm mb-1">Fast Turnaround</p>
      <p className="text-gray-400 text-xs">Same-day service on many common repairs.</p>
    </div>
    <div className="bg-gray-900/70 border border-gray-800 rounded-lg p-4">
      <p className="text-blue-400 font-semibold text-sm mb-1">Free Diagnostics</p>
      <p className="text-gray-400 text-xs">Honest, case-by-case quotes before work starts.</p>
    </div>
    <div className="bg-gray-900/70 border border-gray-800 rounded-lg p-4">
      <p className="text-purple-400 font-semibold text-sm mb-1">Quality Parts</p>
      <p className="text-gray-400 text-xs">Reliable replacements backed by warranty.</p>
    </div>
    <div className="bg-gray-900/70 border border-gray-800 rounded-lg p-4">
      <p className="text-purple-400 font-semibold text-sm mb-1">Local &amp; Friendly</p>
      <p className="text-gray-400 text-xs">Walk-ins welcome right here in Danville, WV.</p>
    </div>
  </div>

  {/* Quick FAQ */}
  <div className="max-w-3xl mx-auto mb-12 space-y-3">
    <h3 className="text-xl font-bold text-white text-center mb-4">Frequently Asked Questions</h3>
    <details className="bg-gray-900 border border-gray-700 rounded-lg p-4">
      <summary className="font-medium text-white cursor-pointer">How much does a repair cost?</summary>
      <p className="text-gray-300 text-sm mt-2">
        Pricing depends on the exact device model and repair needed. Call or email us for a free, upfront estimate.
      </p>
    </details>
    <details className="bg-gray-900 border border-gray-700 rounded-lg p-4">
      <summary className="font-medium text-white cursor-pointer">How long does a typical repair take?</summary>
      <p className="text-gray-300 text-sm mt-2">
        Many common fixes like screen and battery replacements can be completed within 24 hours—often the same day depending on parts.
      </p>
    </details>
    <details className="bg-gray-900 border border-gray-700 rounded-lg p-4">
      <summary className="font-medium text-white cursor-pointer">Do you repair water damage or charging ports?</summary>
      <p className="text-gray-300 text-sm mt-2">
        Yes! Bring your device in as soon as possible for a diagnostic so we can check the damage and give you your best options.
      </p>
    </details>
  </div>

  {/* Contact Us Card */}
  <div id="contact" className="bg-gradient-to-r from-blue-600/15 to-purple-600/15 border border-gray-700 rounded-xl p-6 text-center max-w-2xl mx-auto">
    <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
    <p className="text-gray-300 mb-2">
  <strong className="text-white">Owner/Technician:</strong> Nick Schultz
</p>
    <p className="text-gray-300 mb-2">
      <strong className="text-white">Located At:</strong> On Route 17 at 187 Center St. Danville, WV 25053
    </p>
    <p className="text-gray-300 mb-2">
      <strong className="text-white">Email:</strong>{" "}
      <a href="mailto:nickamy010203@gmail.com" className="text-blue-400 hover:underline">
        nickamy010203@gmail.com
      </a>
    </p>
    <p className="text-gray-300">
      <strong className="text-white">Phone:</strong>{" "}
      <a href="tel:+16815380141" className="text-blue-400 hover:underline">
        (681) 538-0141
      </a>
    </p>
  </div>
</section>

<div className="flex justify-center space-x-6 text-sm text-gray-400">
  <a href="#services" className="hover:text-white transition-colors">
    Services
  </a>
  <a href="#warranty" className="hover:text-white transition-colors">
    Warranty
  </a>
  <a href="#contact" className="hover:text-white transition-colors">
    Contact
  </a>
</div>
        </div>
      </footer>
    </div>
  )
}
