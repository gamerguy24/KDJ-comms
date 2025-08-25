document.addEventListener('DOMContentLoaded', function() {
    const contentFrame = document.getElementById('content-frame');
    const loadingDiv = document.getElementById('loading');
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // The URL we want to load content from (hidden from end users)
    const sourceUrl = atob('aHR0cHM6Ly9jaGFybGVzLnAyNS5saXZlLw=='); // Base64 encoded URL
    
    // Set up the iframe
    contentFrame.onload = function() {
        loadingDiv.style.display = 'none';
        contentFrame.style.display = 'block';
        
        // Ensure iframe takes full available space
        resizeFrames();
    };
    
    // Load the content
    contentFrame.src = sourceUrl;
    
    // Handle tab switching
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding tab
            button.classList.add('active');
            const tabId = button.getAttribute('data-tab');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
    
    function resizeFrames() {
        const headerHeight = document.querySelector('header').offsetHeight;
        const tabsHeight = document.querySelector('.tab-container').offsetHeight;
        const availableHeight = window.innerHeight - headerHeight - tabsHeight;
        
        document.querySelectorAll('iframe').forEach(frame => {
            frame.style.height = availableHeight + 'px';
        });
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.style.height = availableHeight + 'px';
        });
    }
    
    // Adjust iframe size when window is resized
    window.addEventListener('resize', resizeFrames);
    
    // Initial resize
    resizeFrames();
    
    // Hide URL from browser history if possible
    if (window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});
