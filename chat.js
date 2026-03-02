document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatClose = document.getElementById('chat-close');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatBody = document.getElementById('chat-body');

    // Toggle chat window visibility
    chatToggle.addEventListener('click', () => {
        chatWindow.classList.toggle('open');
        if (chatWindow.classList.contains('open')) {
            chatInput.focus();
        }
    });

    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('open');
    });

    // Handle form submission
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = chatInput.value.trim();
        if (!msg) return;

        // Add user message
        appendMessage('user', msg);
        chatInput.value = '';

        // Simulate short delay for bot response
        setTimeout(() => {
            const response = getBotResponse(msg.toLowerCase());
            appendMessage('bot', response);
        }, 600);
    });

    // Append a message to the chat body
    function appendMessage(sender, text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${sender}`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;
        
        msgDiv.appendChild(contentDiv);
        chatBody.appendChild(msgDiv);
        
        // Auto-scroll to the latest message
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    // Rule-based logic for bot responses
    function getBotResponse(text) {
        // Greetings
        if (text.includes('hi') || text.includes('hello') || text.includes('hey')) {
            return "Hello! How can I help you today? Are you looking to book an appointment or learn about our services?";
        }
        
        // Booking intent
        if (text.includes('book') || text.includes('appointment') || text.includes('schedule')) {
            return "I'd love to help you book an appointment. What service are you interested in? We offer Bespoke Cutting, Illuminating Color, Bridal Consultation, and Revitalizing Therapy.";
        }
        
        // Services specifics
        if (text.includes('cut') || text.includes('haircut') || text.includes('trim')) {
            return "Our Bespoke Cutting starts from $150. Would you like to check availability for a specific date?";
        }
        
        if (text.includes('color') || text.includes('dye') || text.includes('balayage') || text.includes('highlight')) {
            return "Our Illuminating Color services start from $280. Do you have a preferred date in mind?";
        }
        
        if (text.includes('bridal') || text.includes('wedding') || text.includes('bride')) {
            return "How exciting! Our bridal packages are tailored to your special day. Please provide your email, and our bridal concierge will send you a detailed brochure.";
        }
        
        if (text.includes('treat')) {
            return "Our Revitalizing Therapy treatments start at $90. It's a great choice for deep-conditioning. What date works for you?";
        }
        
        // Pricing queries
        if (text.includes('price') || text.includes('cost') || text.includes('how much')) {
            return "Our pricing varies by service: Cutting from $150, Color from $280, and Treatments from $90. You can view more details in our services section above!";
        }
        
        // Operating Hours
        if (text.includes('time') || text.includes('hours') || text.includes('open') || text.includes('close')) {
            return "We are open Tuesday to Friday from 9:00 AM - 7:00 PM, and Saturday from 9:00 AM - 5:00 PM. We are closed on Sundays and Mondays.";
        }
        
        // Location
        if (text.includes('location') || text.includes('address') || text.includes('where')) {
            return "We are centrally located at 400 Luxury Avenue, Suite 10, New York, NY 10001.";
        }
        
        // Dates / Days logic
        if (text.includes('monday') || text.includes('sunday')) {
            return "I'm sorry, we are closed on Sundays and Mondays. Would Tuesday work for you?";
        }
        
        if (text.includes('tuesday') || text.includes('wednesday') || text.includes('thursday') || text.includes('friday') || text.includes('saturday') || text.includes('tomorrow') || text.includes('today')) {
            return "That sounds like a great plan. Please fill out the formal 'Request an Appointment' form on our page with your exact details, and our concierge will finalize your slot!";
        }
        
        // Contact details intent
        if (text.includes('@') || text.includes('.com') || text.match(/\d{3}/)) {
            return "Thank you for the information! Our concierge team will reach out to you shortly to confirm the details.";
        }
        
        // Fallback response
        return "I'm still learning, but I understand you need assistance. To ensure you get the best help, please reach our human concierge directly at +1 (212) 555-0199 or hello@luresalon.com.";
    }
});
