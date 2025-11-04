 // Dropdown toggle
    const profileImg = document.querySelector(".profile-img");
    const dropdown = document.getElementById("profileDropdown");

    profileImg.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.classList.toggle("active");
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target) && !profileImg.contains(e.target)) {
        dropdown.classList.remove("active");
      }
    });