// Form submission handling
document.getElementById('jobForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Gmail validation
    const gmail = document.getElementById('gmail').value;
    if (!gmail.endsWith('@gmail.com')) {
        alert('Please enter a valid Gmail address (must end with @gmail.com)');
        return;
    }

    // Age validation
    const age = document.getElementById('age').value;
    if (age < 18) {
        alert('You must be at least 18 years old to apply.');
        return;
    }

    // Simulate submission
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Submitting...';
    submitBtn.disabled = true;

    setTimeout(() => {
        // Show success message
        document.getElementById('successMessage').style.display = 'block';
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Reset form
        document.getElementById('jobForm').reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('successMessage').style.display = 'none';
        }, 5000);
    }, 1500);
});

// Real-time Gmail validation
document.getElementById('gmail').addEventListener('input', function() {
    const gmailInput = this;
    const gmail = gmailInput.value;
    if (gmail && !gmail.endsWith('@gmail.com') && gmail.includes('@')) {
        gmailInput.style.borderColor = '#e74c3c';
    } else {
        gmailInput.style.borderColor = '#e1e5e9';
    }
});

// Label color change on focus
document.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.querySelector('label').style.color = '#667eea';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.querySelector('label').style.color = '#333';
    });
});