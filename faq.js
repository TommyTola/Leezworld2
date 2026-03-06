
    const acc = document.getElementsByClassName("accordion");

    for (let i = 0; i < acc.length; i++) {
      acc[i].addEventListener("click", function() {
        // Optional: close others (accordion style - only one open)
        // Remove if you want multiple open at once
        for (let j = 0; j < acc.length; j++) {
          if (acc[j] !== this) {
            acc[j].classList.remove("active");
            const otherPanel = acc[j].nextElementSibling;
            otherPanel.style.maxHeight = null;
            otherPanel.classList.remove("show");
          }
        }

        this.classList.toggle("active");
        const panel = this.nextElementSibling;
        if (this.classList.contains("active")) {
          panel.style.maxHeight = panel.scrollHeight + "px";
          panel.classList.add("show");
        } else {
          panel.style.maxHeight = null;
          panel.classList.remove("show");
        }
      });
    }