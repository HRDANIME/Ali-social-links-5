// You'll need to replace this URL with the actual image URL

// Since I can't directly use the uploaded images, you have a few options:

// OPTION 1: Upload the Makkah image to an image hosting site like:

// - imgur.com

// - imgbb.com

// - postimages.org

// Then replace the URL below

// OPTION 2: If using this locally or on Vercel, save the image as 'profile.jpg' 

// in the same folder and use: './profile.jpg'

const profileImg = document.getElementById('profileImg');

// Replace this URL with your actual image URL

const imageURL = 'https://sudden-plum-2lcqte63x7.edgeone.app/IMG_20251020_211809_673.jpg';

if (profileImg) {

    profileImg.src = imageURL;

    

    // Fallback: if image doesn't load, show first letter

    profileImg.onerror = function() {

        const container = this.parentElement;

        container.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#667eea,#764ba2);font-size:60px;color:white;font-weight:bold;">A</div>';

    };

}

// Add entrance animation to buttons

const buttons = document.querySelectorAll('.link-button');

buttons.forEach((button, index) => {

    button.style.animationDelay = `${0.1 * index}s`;

    button.style.animation = 'slideUp 0.5s ease-out backwards';

});

// Optional: Add click animation

buttons.forEach(button => {

    button.addEventListener('click', function(e) {

        this.style.transform = 'scale(0.95)';

        setTimeout(() => {

            this.style.transform = '';

        }, 100);

    });

});