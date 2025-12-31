# Pricing Card Component

## Layout Bugs Fixed

### Bug 1: CSS Property Typo
- **Error**: `box-shdow: 0 0 10px #ccc;`
- **Fixed**: `box-shadow: 0 0 10px #ccc;`
- **Impact**: The shadow effect was not rendering due to the typo.

### Bug 2: Missing Closing Tag
- **Error**: `<h2 class="title">Basic Plan<h2>`
- **Fixed**: `<h2 class="title">Basic Plan</h2>`
- **Impact**: Missing closing tag caused HTML structure issues and potential rendering problems.

## Reusable Component Structure

The code has been refactored into a clean, reusable **JavaScript Class** component.

### Files

- **`fixed-original.html`** - Shows the corrected original code with bug fixes highlighted
- **`PricingCard.js`** - Reusable JavaScript class component
- **`pricing-card.css`** - Stylesheet for the component
- **`demo.html`** - Working demo with multiple pricing cards

## Usage

### Basic Usage

```javascript
// Create a new pricing card instance
const card = new PricingCard({
    title: 'Basic Plan',
    price: '$9.99 /month',
    features: ['1 GB Storage', 'Basic Support', 'All Core Features'],
    buttonText: 'Start Trial'
});

// Render to the page
card.render(document.body);

// Add click handler
card.onButtonClick(() => {
    console.log('Button clicked!');
});
```

### Method Chaining

```javascript
const card = new PricingCard({
    title: 'Pro Plan',
    price: '$19.99 /month',
    features: ['10 GB Storage', 'Priority Support'],
    buttonText: 'Get Started'
})
    .onButtonClick(() => alert('Pro Plan selected!'))
    .render(document.getElementById('container'));
```

### Update Card Data

```javascript
// Update individual properties
card.update({ price: '$14.99 /month' });
card.update({ title: 'Premium Plan' });
card.update({ 
    features: ['20 GB Storage', 'Premium Support', 'All Features'] 
});
```

### Remove Card

```javascript
card.remove();
```

## Component API

### Constructor Parameters

- `title` (string) - Card title
- `price` (string) - Price text
- `features` (array) - Array of feature strings
- `buttonText` (string) - Button label text

### Methods

- `createElement()` - Creates and returns the card DOM element
- `render(parent)` - Renders the card to a parent element
- `onButtonClick(handler)` - Sets the button click handler
- `update(data)` - Updates card properties dynamically
- `remove()` - Removes the card from the DOM

## Features

- ✅ Clean class-based architecture
- ✅ Method chaining support
- ✅ Dynamic updates
- ✅ Hover effects with smooth transitions
- ✅ Fully reusable and customizable
- ✅ No external dependencies

## Demo

Open `demo.html` in your browser to see the component in action with multiple pricing cards!
