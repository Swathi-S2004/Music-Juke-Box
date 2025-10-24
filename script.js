    const moods = {
      happy: {
        color: "linear-gradient(135deg, #f9d423, #ff4e50)",
        quotes: [
          "Happiness is not something you postpone for the future — it’s something you create now!",
          "Let your smile change the world, don’t let the world change your smile.",
          "Music gives wings to the soul — keep dancing to life’s beats!",
        ],
        songs: [
          { title: "Mukkala Mukkabala – Kadhalan", link: "https://youtu.be/PjT12Ce0Kw8?si=8JjeCbpgj4NAnj00" },
          { title: "Ottagathai Kattiko – Gentleman", link: "https://youtu.be/BthWzOAihkk?si=KjFKyyUftsAuZ6C_" },
          { title: "Chikku Bukku Rayile – Gentleman", link: "https://youtu.be/mmYoBNtWEqI?si=NnaVFQT08yVS3qqJJ" },
          { title: "Azhagiya Laila – Ullasam", link: "https://youtu.be/CMBXQvZnADU?si=W4mjBuTiV8fw0Ohy" },
          { title: "Andha Arabic Kadaloram – Bombay", link: "https://youtu.be/O8klcliT9G4?si=hmb4Bt-lEJTFI-bO" }
        ]
      },

      romantic: {
        color: "linear-gradient(135deg, #f093fb, #f5576c)",
        quotes: [
          "Love is like music — it’s all about perfect harmony.",
          "Every heartbeat has a rhythm, every love story has a song.",
          "When words fail, music speaks the language of love.",
        ],
        songs: [
          { title: "Vennilave Vennilave – Minsara Kanavu", link: "https://youtu.be/3TVvRETczto?si=qTMLh18XrVHo8IBx" },
          { title: "Malare Mounama – Karnaa", link: "https://youtu.be/gRjKULlhot4?si=rv0ae2Gwfn6TdMFs" },
          { title: "Sundari Kannal Oru Sethi – Thalapathi", link: "https://youtu.be/7wD4H3rghYU?si=GpZT2NCHw_izLboc" },
          { title: "Ennavale Adi Ennavale – Kadhalan", link: "https://youtu.be/rZvhOxBWb0E?si=ik82opMs_Lo6xKhK" },
          { title: "Poove Sempoove – Solla Thudikuthu Manasu", link: "https://youtu.be/xTbZKpvu9jI?si=fSAsH13B70a52xrW" }
        ]
      },

      sad: {
        color: "linear-gradient(135deg, #4b6cb7, #182848)",
        quotes: [
          "Tears come from the heart, not from the brain — but they make you stronger.",
          "Sometimes music is the only medicine the heart needs.",
          "Even broken hearts create the most beautiful melodies.",
        ],
        songs: [
          { title: "Uyire Uyire – Bombay", link: "https://youtu.be/scEISjFAPFk?si=KeUiyJUj7fF8YEAO" },
          { title: "Thenpandi Cheemayile – Nayagan", link: "https://youtu.be/vZVhtai3RsQ?si=BkTv3MXEhCMPxa5Y" },
          { title: "Minnale Nee Vandha Dhan – May Madham", link: "https://youtu.be/6bq8FURdGVk?si=YoFHQ7j5Eh5vv142" },
          { title: "Anbae Anbae – Jeans", link: "https://youtu.be/8gHcHqouEKY?si=wzOj5hJOaeDOCin5" },
          { title: "Enge Enadhu Kavithai – Kandukondain Kandukondain", link: "https://youtu.be/9LBv1TOfo40?si=gfxJs1KdZgf2u8l0" }
        ]
      },

      energetic: {
        color: "linear-gradient(135deg, #00c6ff, #0072ff)",
        quotes: [
          "Energy flows where intention goes — stay unstoppable!",
          "Let the rhythm move you, let your energy speak louder than words.",
          "When the beat drops, let your worries stop!",
        ],
        songs: [
          { title: "Oruvan Oruvan – Muthu", link: "https://youtu.be/p7_GDN6r2OY?si=oVhl1vAnNa1fTzg-" },
          { title: "Veerapandi Kottayile – Thiruda Thiruda", link: "https://youtu.be/PbtcchWTn28?si=oA_43KVk6aZ3wCSJ" },
          { title: "Kalloori Saalai – Kadhal Desam", link: "https://youtu.be/M1uREIFm8C8?si=4i99u96tX4OJvCba" },
          { title: "Pettai Rap – Kadhalan", link: "https://youtu.be/qwnSAPl2wl0?si=FUoGvdtOQWVAOJwM" },
          { title: "Telephone Manipol – Indian", link: "https://youtu.be/LWxCMkbxWcg?si=h7ah0FgMNd-VxNjB" }
        ]
      }
    };

    function showMood() {
      const mood = document.getElementById("mood").value;
      const page = document.getElementById("page");
      const quoteBox = document.getElementById("quote");
      const songListDiv = document.getElementById("songList");
      songListDiv.innerHTML = "";

      if (!mood) {
        quoteBox.innerHTML = "<p>Please select a mood first!</p>";
        page.style.background = "linear-gradient(135deg, #999, #555)";
        return;
      }

      const data = moods[mood];
      page.style.background = data.color;

      // Random quote
      const randomQuote = data.quotes[Math.floor(Math.random() * data.quotes.length)];
      quoteBox.textContent = randomQuote;

      // Song buttons
      data.songs.forEach(song => {
        const songButton = document.createElement("a");
        songButton.href = song.link;
        songButton.target = "_blank";
        songButton.className = "song-btn";
        songButton.textContent = song.title;
        songListDiv.appendChild(songButton);
      });
    }
