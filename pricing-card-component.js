/**
 * Reusable Pricing Card Component
 * Usage: createPricingCard({ title, price, features, buttonText, onButtonClick })
 */

function createPricingCard(config) {
    const {
        title = 'Basic Plan',
        price = '$9.99 /month',
        features = [],
        buttonText = 'Start Trial',
        onButtonClick = null
    } = config;

    // Create the card container
    const card = document.createElement('div');
    card.className = 'pricing-card';

    // Create title
    const titleElement = document.createElement('h2');
    titleElement.className = 'title';
    titleElement.textContent = title;
    card.appendChild(titleElement);

    // Create price
    const priceElement = document.createElement('p');
    priceElement.className = 'price';
    priceElement.textContent = price;
    card.appendChild(priceElement);

    // Create features list
    const featuresList = document.createElement('ul');
    featuresList.className = 'features';
    
    features.forEach(feature => {
        const listItem = document.createElement('li');
        listItem.textContent = feature;
        featuresList.appendChild(listItem);
    });
    
    card.appendChild(featuresList);

    // Create button
    const button = document.createElement('button');
    button.className = 'btn';
    button.textContent = buttonText;
    
    if (onButtonClick) {
        button.addEventListener('click', onButtonClick);
    }
    
    card.appendChild(button);

    return card;
}

// Example usage:
// const card1 = createPricingCard({
//     title: 'Basic Plan',
//     price: '$9.99 /month',
//     features: ['1 GB Storage', 'Basic Support', 'All Core Features'],
//     buttonText: 'Start Trial',
//     onButtonClick: () => console.log('Trial started!')
// });
// document.body.appendChild(card1);

