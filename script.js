document.addEventListener('DOMContentLoaded', () => {
    const discoverBtn = document.getElementById('discoverBtn');
    const birthDateInput = document.getElementById('birthDate');
    const resultArea = document.getElementById('resultArea');
    const loader = document.getElementById('loader');
    const apodContent = document.getElementById('apodContent');
    const errorMessage = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');

    const apodImage = document.getElementById('apodImage');
    const videoPlaceholder = document.getElementById('videoPlaceholder');
    const apodVideo = document.getElementById('apodVideo');
    const apodTitle = document.getElementById('apodTitle');
    const apodDate = document.getElementById('apodDate');
    const apodExplanation = document.getElementById('apodExplanation');

    // Set max date to today
    const today = new Date().toISOString().split('T')[0];
    birthDateInput.setAttribute('max', today);

    discoverBtn.addEventListener('click', async () => {
        const date = birthDateInput.value;
        if (!date) {
            showError("Please select a date first.");
            return;
        }

        // Reset UI
        resultArea.classList.remove('hidden');
        loader.classList.remove('hidden');
        apodContent.classList.add('hidden');
        errorMessage.classList.add('hidden');

        try {
            const response = await fetch(`http://127.0.0.1:5001/api/apod?date=${date}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to fetch celestial data");
            }

            displayApod(data);
        } catch (error) {
            showError(error.message);
        } finally {
            loader.classList.add('hidden');
        }
    });

    function displayApod(data) {
        apodTitle.textContent = data.title;
        apodDate.textContent = data.date;
        apodExplanation.textContent = data.explanation;

        // Handle Media Type
        if (data.media_type === 'image') {
            apodImage.src = data.url;
            apodImage.classList.remove('hidden');
            videoPlaceholder.classList.add('hidden');
        } else if (data.media_type === 'video') {
            apodVideo.src = data.url;
            videoPlaceholder.classList.remove('hidden');
            apodImage.classList.add('hidden');
        }

        apodContent.classList.remove('hidden');
    }

    function showError(message) {
        errorText.textContent = message;
        errorMessage.classList.remove('hidden');
        resultArea.classList.remove('hidden');
    }
});
