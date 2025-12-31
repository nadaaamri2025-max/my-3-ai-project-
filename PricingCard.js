/**
 * PricingCard - Reusable Web Component Class
 * 
 * Usage:
 * const card = new PricingCard({
 *     title: 'Basic Plan',
 *     price: '$9.99 /month',
 *     features: ['1 GB Storage', 'Basic Support', 'All Core Features'],
 *     buttonText: 'Start Trial'
 * });
 * 
 * card.render(document.body);
 * card.onButtonClick(() => console.log('Clicked!'));
 */

class PricingCard {
    constructor({ title, price, features, buttonText }) {
        this.title = title || 'Basic Plan';
        this.price = price || '$9.99 /month';
        this.features = features || [];
        this.buttonText = buttonText || 'Start Trial';
        this.buttonClickHandler = null;
        this.element = null;
    }

    /**
     * Creates and returns the card HTML element
     */
    createElement() {
        const card = document.createElement('div');
        card.className = 'pricing-card';

        // Title
        const titleEl = document.createElement('h2');
        titleEl.className = 'title';
        titleEl.textContent = this.title;
        card.appendChild(titleEl);

        // Price
        const priceEl = document.createElement('p');
        priceEl.className = 'price';
        priceEl.textContent = this.price;
        card.appendChild(priceEl);

        // Features list
        const featuresList = document.createElement('ul');
        featuresList.className = 'features';
        
        this.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });
        
        card.appendChild(featuresList);

        // Button
        const button = document.createElement('button');
        button.className = 'btn';
        button.textContent = this.buttonText;
        
        if (this.buttonClickHandler) {
            button.addEventListener('click', this.buttonClickHandler);
        }
        
        card.appendChild(button);

        this.element = card;
        return card;
    }

    /**
     * Renders the card to a parent element
     * @param {HTMLElement} parent - Parent element to append the card to
     */
    render(parent) {
        if (!this.element) {
            this.createElement();
        }
        parent.appendChild(this.element);
        return this;
    }

    /**
     * Sets the button click handler
     * @param {Function} handler - Click event handler function
     */
    onButtonClick(handler) {
        this.buttonClickHandler = handler;
        if (this.element) {
            const button = this.element.querySelector('.btn');
            if (button) {
                button.addEventListener('click', handler);
            }
        }
        return this;
    }

    /**
     * Updates the card data
     * @param {Object} data - Object with title, price, features, or buttonText
     */
    update({ title, price, features, buttonText }) {
        if (title !== undefined) {
            this.title = title;
            if (this.element) {
                const titleEl = this.element.querySelector('.title');
                if (titleEl) titleEl.textContent = title;
            }
        }
        
        if (price !== undefined) {
            this.price = price;
            if (this.element) {
                const priceEl = this.element.querySelector('.price');
                if (priceEl) priceEl.textContent = price;
            }
        }
        
        if (features !== undefined) {
            this.features = features;
            if (this.element) {
                const featuresList = this.element.querySelector('.features');
                if (featuresList) {
                    featuresList.innerHTML = '';
                    features.forEach(feature => {
                        const li = document.createElement('li');
                        li.textContent = feature;
                        featuresList.appendChild(li);
                    });
                }
            }
        }
        
        if (buttonText !== undefined) {
            this.buttonText = buttonText;
            if (this.element) {
                const button = this.element.querySelector('.btn');
                if (button) button.textContent = buttonText;
            }
        }
        
        return this;
    }

    /**
     * Removes the card from the DOM
     */
    remove() {
        if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
        return this;
    }
}

