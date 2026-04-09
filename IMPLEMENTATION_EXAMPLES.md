# 💡 Implementation Examples & Code Snippets

## SignUp Page Structure

### HTML Structure
```jsx
<div className="signup-container">
  <div className="container-fluid min-vh-100">
    <div className="row w-100 g-0 align-items-center">
      {/* Left: Form */}
      <div className="col-lg-6">
        <div className="signup-form-wrapper">
          {/* Form content */}
        </div>
      </div>
      
      {/* Right: Decoration (desktop only) */}
      <div className="col-lg-6 d-none d-lg-flex signup-decoration">
        {/* Decoration content */}
      </div>
    </div>
  </div>
</div>
```

### Form Input Pattern
```jsx
<div className="form-group mb-4">
  <label htmlFor="fieldName" className="form-label fw-semibold mb-2">
    Field Label
  </label>
  <input
    type="text"
    className={`form-control form-input-custom ${errors.field ? 'is-invalid' : ''}`}
    id="fieldName"
    name="fieldName"
    placeholder="Enter your input"
    value={formData.fieldName}
    onChange={handleChange}
  />
  {errors.fieldName && <div className="error-message mt-2">{errors.fieldName}</div>}
</div>
```

### Button Pattern
```jsx
<button type="submit" className="btn btn-signup w-100 fw-bold py-3">
  Sign Up
</button>

<button type="button" className="btn btn-social-google w-100">
  <svg>...</svg>
  Sign up with Google
</button>
```

---

## Applying Animations to New Components

### 1. Import Global Animations
```jsx
import '../animations.css';
```

### 2. Use Pre-defined Classes
```jsx
// For product cards
<div className="product-card">...</div>

// For cart items
<div className="cart-item">...</div>

// For buttons
<button className="btn-signup">Action</button>
<button className="add-to-cart-btn">Add</button>
<button className="checkout-btn">Checkout</button>

// For controls
<button className="qty-btn">+</button>
<input className="qty-input" />
```

### 3. Custom Animations with Delays
```jsx
// For staggered animations
{products.map((product, index) => (
  <div 
    key={product._id} 
    className="product-card"
    style={{ animationDelay: `${index * 0.1}s` }}
  >
    {/* Content */}
  </div>
))}

// For lists
{cartItems.map((item, index) => (
  <div 
    className="cart-item"
    style={{ animationDelay: `${index * 0.1}s` }}
  >
    {/* Content */}
  </div>
))}
```

---

## Common Animation Patterns

### 1. Form Entrance
```css
.form-group {
  animation: slideInUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.form-group:nth-child(1) { animation-delay: 0.3s; }
.form-group:nth-child(2) { animation-delay: 0.4s; }
.form-group:nth-child(3) { animation-delay: 0.5s; }
.form-group:nth-child(4) { animation-delay: 0.6s; }
```

### 2. List Item Stagger
```jsx
{items.map((item, index) => (
  <div
    key={item.id}
    style={{
      animation: 'slideInLeft 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
      animationDelay: `${index * 0.1}s`,
      animationFillMode: 'both'
    }}
  >
    {item.name}
  </div>
))}
```

### 3. Hover Lift Effect
```css
.card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 32px rgba(253, 162, 2, 0.2);
}
```

### 4. Button Shine Effect
```css
.btn {
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.5s ease;
}

.btn:hover::before {
  left: 100%;
}
```

### 5. Focus State Animation
```css
.input {
  transition: all 0.2s ease;
  border: 2px solid #e0e0e0;
}

.input:focus {
  border-color: #fda202;
  box-shadow: 0 0 0 3px rgba(253, 162, 2, 0.1);
  transform: translateY(-2px);
}
```

---

## Creating Similar Pages

### Product Page
```jsx
import '../animations.css';

function Products() {
  return (
    <div className="container-fluid">
      <div className="row">
        {products.map((product, index) => (
          <div 
            key={product.id} 
            className="col-lg-3 col-md-4 col-sm-6 mb-4"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="card product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <h5 className="product-title">{product.name}</h5>
              <p className="product-price">₦{product.price}</p>
              <button className="btn add-to-cart-btn w-100">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Cart Item Component
```jsx
function CartItem({ item, index, onRemove, onQuantityChange }) {
  return (
    <div 
      className="cart-item" 
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="row align-items-center">
        <div className="col-3">
          <img src={item.image} alt={item.name} />
        </div>
        <div className="col-6">
          <h6>{item.name}</h6>
          <button className="remove-btn" onClick={() => onRemove(item.id)}>
            Remove
          </button>
        </div>
        <div className="col-3">
          <div className="quantity-controls">
            <button className="qty-btn">−</button>
            <input className="qty-input" value={item.quantity} />
            <button className="qty-btn">+</button>
          </div>
          <div className="text-end">₦{item.total}</div>
        </div>
      </div>
    </div>
  );
}
```

---

## Customization Examples

### Change Primary Color
```css
/* In your CSS file */
:root {
  --primary-color: #your-new-color;
  --secondary-color: #your-dark-variant;
  --accent-color: #your-light-variant;
}

/* Update button gradients */
.btn-signup {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
}
```

### Adjust Animation Speed
```css
/* Make all animations faster */
.form-group {
  animation: slideInUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.product-card {
  animation: slideInUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

### Add Custom Animation
```css
/* In animations.css */
@keyframes customEffect {
  0% {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Use it */
.my-element {
  animation: customEffect 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
```

### Disable Animations Globally
```css
/* In main CSS */
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

---

## Performance Tips

### ✅ DO:
```jsx
// Use transform for animations (GPU accelerated)
transform: translateY(-8px)

// Use opacity for fading (GPU accelerated)
opacity: 0.5

// Use cubic-bezier for smooth motion
animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1)

// Add will-change hint for complex animations
will-change: transform, opacity

// Use animation-fill-mode
animation-fill-mode: both
```

### ❌ DON'T:
```jsx
// Avoid animating these (causes reflows)
- height
- width
- position
- left/right/top/bottom
- background-color
- box-shadow (mostly)

// Avoid too many simultaneous animations
// Avoid animation-duration < 0.2s
// Avoid animation keyframes with many stops
```

---

## Testing Animations

### Browser DevTools
```javascript
// Slow down animations in Chrome/Edge DevTools
1. Open DevTools (F12)
2. Go to Rendering
3. Scroll to "Animation"
4. Set to 10% or slower
```

### Check Performance
```javascript
// Check FPS in DevTools
1. Open Performance tab
2. Click Record
3. Interact with page
4. Stop recording
5. Look for 60 FPS (smooth) or 30 FPS (acceptable)
```

### Test Motion Preferences
```css
/* Simulate prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  /* All animations disabled */
}

/* In Windows Settings:
1. Settings → Ease of Access
2. Display → Show animations
3. Turn off "Show animations"
*/
```

---

## Common Issues & Solutions

### Issue: Animation Not Playing
**Solution:**
```css
/* Ensure element has proper display and visibility */
.element {
  display: block; /* Not 'none' or 'hidden' */
  visibility: visible;
  animation: yourAnimation 0.6s ease both;
}
```

### Issue: Animation Choppy/Janky
**Solution:**
```css
/* Use will-change for complex animations */
.element {
  will-change: transform, opacity;
  animation: yourAnimation 0.6s ease both;
}

/* Increase animation duration */
animation-duration: 0.8s; /* Was 0.3s */
```

### Issue: Animation Timing Off
**Solution:**
```css
/* Use animation-fill-mode */
.element {
  animation: slideIn 0.6s ease both; /* both = fills forward and backward */
}

/* Check animation-delay doesn't conflict */
animation-delay: 0s; /* Not negative or too large */
```

### Issue: Not Responsive on Mobile
**Solution:**
```css
/* Add media queries for animations */
@media (max-width: 768px) {
  .element {
    animation-duration: 0.3s; /* Faster on mobile */
    animation-delay: 0.1s; /* Shorter delay */
  }
}
```

---

## Quick Copy-Paste Snippets

### Animating a New Component
```jsx
import '../animations.css';

export function MyComponent() {
  return (
    <div className="container my-4">
      <h2 style={{ animation: 'slideInLeft 0.6s ease' }}>Title</h2>
      
      <div className="row">
        {items.map((item, i) => (
          <div 
            key={item.id}
            className="col-lg-3"
            style={{ 
              animation: 'slideInUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
              animationDelay: `${i * 0.1}s`,
              animationFillMode: 'both'
            }}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Reusable Animated Card
```jsx
export function AnimatedCard({ children, delay = 0 }) {
  return (
    <div 
      className="card product-card"
      style={{ 
        animationDelay: `${delay}s`,
        animation: 'slideInUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
        animationFillMode: 'both'
      }}
    >
      {children}
    </div>
  );
}

// Usage:
<AnimatedCard delay={0.1}>Content</AnimatedCard>
<AnimatedCard delay={0.2}>Content</AnimatedCard>
```

### Animated Button Hook
```jsx
export function useAnimatedClick() {
  const handleClick = (e) => {
    const element = e.currentTarget;
    element.style.animation = 'none';
    setTimeout(() => {
      element.style.animation = 'bounce 0.6s ease';
    }, 10);
  };
  
  return handleClick;
}

// Usage:
const handleClick = useAnimatedClick();
<button onClick={handleClick}>Click me</button>
```

---

## Resources

- **CSS Animations**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations
- **Transform**: https://developer.mozilla.org/en-US/docs/Web/CSS/transform
- **Easing Functions**: https://easings.net/
- **Browser Support**: https://caniuse.com/

---

Ready to create amazing animations! 🚀
