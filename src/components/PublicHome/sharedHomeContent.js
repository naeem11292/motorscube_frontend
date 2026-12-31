
import IconBudget from "../../assets/Buy-with-ease/1.png";
import IconRide from "../../assets/Buy-with-ease/2.png";
import IconIndependence from "../../assets/Buy-with-ease/3.png";

import DailyBuyers from "../../assets/Sell-on-clicks/daily-buyers.png";
import FiveMinutes from "../../assets/Sell-on-clicks/five-minutes.png";
import Monitoring from "../../assets/Sell-on-clicks/monitoring.png";

const buyIcons = [IconBudget, IconRide, IconIndependence];

const sellIcons = [DailyBuyers, FiveMinutes, Monitoring];

const createBuyBenefits = (items) =>
  items.map((item, index) => ({
    id: index + 1,
    title: item[0],
    description: item[1],
    icon: buyIcons[index],
  }));

const createSellBenefits = (items) =>
  items.map((item, index) => ({
    id: index + 1,
    title: item[0],
    description: item[1],
    icon: sellIcons[index],
  }));

const createManageCards = (items) =>
  items.map((item, index) => ({
    id: index + 1,
    icon: item[0],
    title: item[1],
    description: item[2],
  }));

export const sharedHomeContent = {
  cars: {
    buy: {
      label: "Buy With Ease",
      title: "Your Car. Your Way.",
      subtitle:
        "Browse by budget, explore rides you’ll love, or finance independently. We make buying simple, flexible, and stress-free.",
      benefits: createBuyBenefits([
        [
          "Car With Budget",
          "Find 1000’s of cars across Pakistan. Set your car preferences and find car that suits your financial and other needs.",
        ],
        [
          "Love every Ride",
          "Browse with ease, find cars you truly connect with, and make confident decisions all in one seamless experience.",
        ],
        [
          "Buy with Independence",
          "On MotorsCube buy cars from private or dealers. Get finance & insurance for your next dream car. Search & buy on clicks.",
        ],
      ]),
    },

    manage: {
      label: "Manage Your Car",
      title: "Everything Your Car Needs",
      description:
        "From maintenance to management, handle your car services, reminders, and updates effortlessly, all in one place.",
      cards: createManageCards([
        [
          "🚘",
          "We Keep Your Car Going",
          "With us you keep moving with ease. Search Car Parts, Accessories, Workshops, Leasing & insurance companies and much more.",
        ],
        [
          "🔧",
          "Stay on Top of Maintenance",
          "Keep track of your vehicle maintenance and discover trusted workshops and services to keep your car in excellent condition.",
        ],
        [
          "📋",
          "Manage Everything Easily",
          "Keep your car information, service updates, and important reminders organized in one convenient place.",
        ],
      ]),
    },

    sell: {
      label: "Sell On Clicks",
      title: "Sell Faster. Smarter. Online.",
      subtitle:
        "List your vehicle in minutes and reach thousands of serious buyers every day.",
      benefits: createSellBenefits([
        [
          "100’s of Daily Buyers",
          "Post your vehicle ad for FREE and show it to 100’s of daily visitors. We can sell your vehicle more quickly than any where.",
        ],
        [
          "5 Minutes to Sell",
          "In simple steps sell your vehicle and even for FREE. Simply join us and starting selling.",
        ],
        [
          "Complete Monitoring Solutions",
          "Buy, sell, or hire any vehicle with complete confidence. MotorsCube connects you with verified listings, trusted dealers.",
        ],
      ]),
    },
  },

  bikes: {
    buy: {
      label: "Buy With Ease",
      title: "Your Bike. Your Way.",
      subtitle:
        "Browse by budget, discover motorcycles you love, and find your next ride. We make buying simple, flexible, and stress-free.",
      benefits: createBuyBenefits([
        [
          "Bike Within Your Budget",
          "Explore thousands of motorcycles across Pakistan. Set your budget and preferences to find a bike that matches your needs.",
        ],
        [
          "Love Every Ride",
          "Discover motorcycles you truly connect with. Compare different models, explore features, and find your perfect ride.",
        ],
        [
          "Buy with Independence",
          "Buy motorcycles directly from private sellers or trusted dealers on MotorsCube. Explore your options and make confident decisions.",
        ],
      ]),
    },

    manage: {
      label: "Manage Your Bike",
      title: "Everything Your Bike Needs",
      description:
        "From maintenance to management, handle your motorcycle services, reminders, and updates effortlessly, all in one place.",
      cards: createManageCards([
        [
          "🏍️",
          "Keep Your Bike Moving",
          "Find everything your motorcycle needs. Explore bike parts, accessories, workshops, leasing, insurance companies and much more.",
        ],
        [
          "🔧",
          "Stay on Top of Maintenance",
          "Keep track of your motorcycle maintenance and discover trusted workshops and services to keep your bike in excellent condition.",
        ],
        [
          "📋",
          "Manage Everything Easily",
          "Keep your bike information, service updates, and important reminders organized in one convenient place.",
        ],
      ]),
    },

    sell: {
      label: "Sell Your Bike On Clicks",
      title: "Sell Faster. Smarter. Online.",
      subtitle:
        "List your motorcycle in minutes and connect with thousands of serious bike buyers every day.",
      benefits: createSellBenefits([
        [
          "100’s of Daily Bike Buyers",
          "Post your motorcycle ad for FREE and showcase it to hundreds of daily visitors. Reach serious bike buyers and sell your motorcycle faster.",
        ],
        [
          "5 Minutes to Sell Your Bike",
          "List your motorcycle in just a few simple steps. Join MotorsCube and start selling your bike online, even for FREE.",
        ],
        [
          "Complete Monitoring Solutions",
          "Buy or sell motorcycles with confidence. MotorsCube connects you with trusted sellers, verified listings, and reliable dealers.",
        ],
      ]),
    },
  },

  commercial: {
    buy: {
      label: "Buy With Ease",
      title: "Your Business. Your Vehicle. Your Way.",
      subtitle:
        "Browse commercial vehicles by budget, compare your options, and find the right vehicle for your business. MotorsCube makes buying simple, flexible, and stress-free.",
      benefits: createBuyBenefits([
        [
          "Commercial Vehicles Within Your Budget",
          "Explore commercial vehicles across Pakistan. Set your budget and preferences to find the right truck, van, or business vehicle.",
        ],
        [
          "Find the Right Vehicle for Your Business",
          "Discover commercial vehicles that match your business needs. Compare models, explore features, and choose with confidence.",
        ],
        [
          "Buy with Independence",
          "Buy commercial vehicles directly from private sellers or trusted dealers on MotorsCube. Explore your options and make informed decisions.",
        ],
      ]),
    },

    manage: {
      label: "Manage Your Commercial Vehicle",
      title: "Everything Your Business Vehicle Needs",
      description:
        "From maintenance to management, handle your commercial vehicle services, reminders, and updates effortlessly, all in one place.",
      cards: createManageCards([
        [
          "🚛",
          "Keep Your Business Moving",
          "Find everything your commercial vehicle needs. Explore vehicle parts, accessories, workshops, leasing, insurance companies and much more.",
        ],
        [
          "🔧",
          "Stay on Top of Maintenance",
          "Keep track of your vehicle maintenance and discover trusted workshops and services to keep your commercial vehicle in excellent working condition.",
        ],
        [
          "📋",
          "Manage Everything Easily",
          "Keep your vehicle information, service updates, and important reminders organized in one convenient place.",
        ],
      ]),
    },

    sell: {
      label: "Sell Your Commercial Vehicle On Clicks",
      title: "Sell Faster. Smarter. Online.",
      subtitle:
        "List your commercial vehicle in minutes and connect with buyers looking for reliable business vehicles.",
      benefits: createSellBenefits([
        [
          "Daily Commercial Vehicle Buyers",
          "Post your commercial vehicle ad and showcase it to buyers searching for trucks, vans, and business vehicles.",
        ],
        [
          "5 Minutes to List",
          "Create your commercial vehicle listing in a few simple steps and start reaching potential buyers on MotorsCube.",
        ],
        [
          "Complete Monitoring Solutions",
          "Manage your listing and connect with interested buyers through MotorsCube's vehicle marketplace.",
        ],
      ]),
    },
  },

  plants: {
    buy: {
      label: "Buy Plants With Ease",
      title: "Your Business. Your Machinery.",
      subtitle:
        "Browse plants and machinery within your budget, explore equipment for your projects, and connect with sellers. MotorsCube makes buying easier.",
      benefits: createBuyBenefits([
        [
          "Plants Within Budget",
          "Explore a wide range of plants and machinery across Pakistan. Compare prices, set your budget, and find equipment that meets your business needs.",
        ],
        [
          "Find the Right Machinery",
          "Discover construction, industrial, and agricultural machinery. Explore different options and choose equipment that helps your projects move forward.",
        ],
        [
          "Buy with Confidence",
          "Connect with private sellers and trusted dealers on MotorsCube. Compare available equipment, contact sellers, and make informed buying decisions.",
        ],
      ]),
    },

    manage: {
      label: "Manage Your Plant",
      title: "Everything Your Machinery Needs",
      description:
        "From maintenance to management, handle your machinery services, equipment updates, and important reminders effortlessly, all in one place.",
      cards: createManageCards([
        [
          "🚜",
          "Keep Your Machinery Running",
          "Find machinery parts, accessories, equipment suppliers, workshops, and service providers to keep your operations running smoothly.",
        ],
        [
          "🔧",
          "Stay on Top of Maintenance",
          "Keep track of equipment servicing, maintenance schedules, and repairs to maintain performance and reduce unexpected downtime.",
        ],
        [
          "📋",
          "Manage Your Equipment Easily",
          "Keep equipment details, service records, updates, and important maintenance reminders organized in one convenient place.",
        ],
      ]),
    },

    sell: {
      label: "Sell Your Plant On Clicks",
      title: "Sell Faster. Smarter. Online.",
      subtitle:
        "List your plant and equipment in minutes and connect with buyers looking for machinery and industrial equipment.",
      benefits: createSellBenefits([
        [
          "Daily Plant & Machinery Buyers",
          "Post your plant or machinery ad and reach buyers searching for construction, industrial, and agricultural equipment.",
        ],
        [
          "5 Minutes to List",
          "Create your plant or machinery listing in a few simple steps and start connecting with potential buyers.",
        ],
        [
          "Complete Monitoring Solutions",
          "Showcase your equipment, manage your listings, and connect with interested buyers through MotorsCube.",
        ],
      ]),
    },
  },

  machinery: {
    buy: {
      label: "Buy With Ease",
      title: "Your Machinery. Your Way.",
      subtitle:
        "Explore machinery within your budget, discover equipment for your projects and connect with sellers. We make buying machinery simple and convenient.",
      benefits: createBuyBenefits([
        [
          "Machinery For Every Budget",
          "Explore a wide range of construction and industrial machinery across Pakistan. Compare prices and find machines that match your budget and business requirements.",
        ],
        [
          "Find The Right Machine",
          "Browse different makes, models and machinery categories. Discover the equipment you need for your next construction or industrial project.",
        ],
        [
          "Buy With Confidence",
          "Connect with machinery sellers and dealers. Explore available options, compare listings and make informed buying decisions on MotorsCube.",
        ],
      ]),
    },

    manage: {
      label: "Manage Your Machinery",
      title: "Everything Your Machinery Needs",
      description:
        "Keep your machinery in top condition with easy access to maintenance services, equipment updates, and essential tools. Manage your machinery and keep your operations running smoothly.",
      cards: createManageCards([
        [
          "🏗️",
          "Keep Your Machinery Running",
          "Find the right machinery and equipment to keep your business operations running efficiently.",
        ],
        [
          "🔧",
          "Stay on Top of Maintenance",
          "Keep your machinery maintained and ready for every project with the right tools and services.",
        ],
        [
          "📋",
          "Manage Your Equipment Easily",
          "Find machinery solutions, explore equipment options, and manage your business needs with ease.",
        ],
      ]),
    },

    sell: {
      label: "Sell Your Machinery On Clicks",
      title: "Sell Faster. Smarter. Online.",
      subtitle:
        "List your machinery in minutes and connect with buyers looking for construction and industrial equipment.",
      benefits: createSellBenefits([
        [
          "Daily Machinery Buyers",
          "Post your machinery ad and reach buyers searching for construction, industrial, and heavy equipment across Pakistan.",
        ],
        [
          "5 Minutes to List",
          "Create your machinery listing in a few simple steps and start reaching potential buyers on MotorsCube.",
        ],
        [
          "Complete Monitoring Solutions",
          "Showcase your machinery, manage your listings, and connect with interested dealers and buyers.",
        ],
      ]),
    },
  },
};
