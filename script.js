//your JS code here. If required.
const form = document.getElementById("loginForm");
        const usernameInput = document.getElementById("username");
        const passwordInput = document.getElementById("password");
        const checkbox = document.getElementById("checkbox");
        const existingBtn = document.getElementById("existing");

        // 🔹 Check if credentials exist on page load
        window.addEventListener("DOMContentLoaded", () => {
            const savedUsername = localStorage.getItem("username");
            const savedPassword = localStorage.getItem("password");

            if (savedUsername && savedPassword) {
                existingBtn.style.display = "inline-block";
            }
        });

        // ✅ Form Submission Behavior
        form.addEventListener("submit", function (e) {
            e.preventDefault(); // Prevent page reload

            const username = usernameInput.value;
            const password = passwordInput.value;

            alert(`Logged in as ${username}`);

            if (checkbox.checked) {
                localStorage.setItem("username", username);
                localStorage.setItem("password", password);
                existingBtn.style.display = "inline-block";
            } else {
                localStorage.removeItem("username");
                localStorage.removeItem("password");
                existingBtn.style.display = "none";
            }

            // Optional: Reset form after submit
            form.reset();
        });

        // ✅ Login as Existing User
        existingBtn.addEventListener("click", function () {
            const savedUsername = localStorage.getItem("username");

            if (savedUsername) {
                alert(`Logged in as ${savedUsername}`);
            }
        });