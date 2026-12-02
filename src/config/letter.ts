/**
 * ─────────────────────────────────────────────────────────────
 *  A Little Lily for You — all the words on the site live here.
 * ─────────────────────────────────────────────────────────────
 *
 *  Edit this file to change any text. Each string in `letter`
 *  becomes one page ("Bagian X dari Y") — the page count updates
 *  automatically if you add or remove paragraphs.
 *
 *  The letter is rendered with `white-space: pre-wrap`, so every
 *  space, comma and emoticon shows up exactly as typed here.
 */

export const siteTitle = 'A Little Lily for You';

export const opening = {
  teaser: 'psst... ada orang cantik nih♡',
  openButton: 'Buka suratnya',
};

/** The apology letter — one string per paragraph, in order. */
export const letter: string[] = [
  'sayang, aku mau minta maaf ya buat tadi. aku sadar cara aku nunjukin bete mungkin bikin kamu ngerasa aku cuma mikirin perasaan aku sendiri. aku tau kamu lagi sibuk, cuma aku ngerasa kek , kamu slowresp , terus aku harus rechat dulu buat dibales , terus aku lihat kamu selalu on tiktok tapi kek ga ada sempet waktu buat call walau sebentar aja, aku sedih tapi disisi lain juga aku ga mau bikin kamu ngerasa harus selalu punya waktu buat call atau ngobrol sama aku. aku cuma kangen aja sama waktu kita yang bisa ngobrol lama, tapi mungkin cara ku yang salah , aku terlalu egois , maaf ya kalo kamu ngerasa pressure :)',

  'aku juga mau jujur, kadang aku pengen kamu ngabarin aku kek kalau kamu lagi sibuk atau kasih tau kamu lagi ngapain. kalau bisa, pakai foto atau ss kayak yang biasanya aku lakuin ke kamu. bukan karena aku mau ngatur kamu atau ga percaya sama kamu, tapi karena aku suka overthinking dan hal kecil kayak gitu bisa bikin aku lebih tenang. makanya setiap aku sibuk aku juga sempetin foto biar kamu paham dan ga perlu khawatir sama keadaan aku, kadang aku berharap kamu kaya gitu juga ke aku. selama 2 hari ini aku beneran ga ngapa2in , aku sedih , aku bt , hanya karena waktu kita sedikit banget, aku bukannya ga ngabarin , aku beneran ga ngapa ngapain , ga makan ga mandi , diem doang , bengong , nangis sampe capek. maaf ya kalau kadang sifat dan perlakuan aku malah bikin kamu ngerasa tertekan.',

  'aku kangen kita yang dulu, yang bisa ngobrol lama, dan selalu ada waktu . sekarang kita lebih sering cuma call buat bilang good night terus tidur. aku ngerti kamu lagi sibuk sekolah, dan aku ga nyalahin kamu karena itu. aku cuma kangen punya waktu lebih banyak sama kamu.',

  'aku tau mungkin kamu ga bermaksud bikin aku ngerasa kayak gitu. aku juga ngerti kalau kamu punya kesibukan sendiri, capek, dan pengen ngabisin waktu sama temen-temen kamu. aku ga mau kamu ngerasa harus selalu ada buat aku. aku cuma berharap kita bisa sempetin nyari waktu buat ngobrol.',

  'aku juga mau jelasin soal aku yang kadang suka minta bukti ke kamu. aku emang orangnya suka overthinking, kadang pikiranku suka kemana mana sendiri. apalagi aku pernah punya pengalaman dibohongi sebelumnya, jadi kadang aku masih suka takut kalau hal yang sama kejadian lagi. makanya aku suka nanya atau minta bukti, bukan karena aku mau nuduh kamu bohong atau ga percaya sama kamu, tapi karena aku pengen diyakinin aja , biar sedikit lebih tenang.',

  'tapi aku sadar mungkin cara aku ngomongnya salah, makanya kesannya kayak aku lagi nuduh kamu. aku minta maaf ya kalau selama ini aku bikin kamu ngerasa ga dipercaya / neken kamu buat bukti sesuatu ke aku. aku ga mau pengalaman aku yang dulu malah jadi beban buat kamu sekarang :(',

  'aku mau belajar buat lebih tenang dan ga langsung mikir yang aneh aneh. aku juga mau belajar buat nyampein perasaan aku dengan cara yang lebih baik, supaya kamu ngerti apa yang aku rasain tanpa ngerasa kalau aku lagi nuduh kamu.',

  'aku juga sadar dulu aku pernah sibuk dan mungkin bikin kamu ngerasain hal yang sama. sekarang aku baru ngerti gimana rasanya kangen sama seseorang, tapi orangnya lagi ga punya banyak waktu buat kita. aku ga mau nyalahin kamu karena sekarang kamu sibuk, apalagi aku tau kamu lagi punya banyak kegiatan di sekolah.',

  'aku sayang kamu, dan aku ga mau kita terus terusan berantem gara gara hal kayak gini. aku pengen kita bisa saling ngerti, aku belajar buat lebih memahami kesibukan kamu, dan aku juga berharap kamu bisa memahami perasaan aku.',

  'maaf ya sayang , kadang aku kurang ngertiin kamu , kurang perhatian , maaf kalo aku berlebihan , maaf ya kadang sikap aku kaya gini kekamu karena aku sayang kamu banget sm kamu , aku cuma punya kamu dan aku pengen kita bisa baik baik lagi :( .',
];

export const letterUi = {
  next: 'lanjut baca',
  back: 'kembali',
  progress: (current: number, total: number) => `Bagian ${current} dari ${total}`,
};

export const bloom = {
  intro: 'aku masih punya satu hal kecil buat kamu...',
  bloomButton: 'Mekarkan bunganya ♡',
  thanks: 'makasih ya udah mau baca surat aku sampai selesai ♡',
  moreButton: 'ada satu hal lagi...',
};

export const surprise = {
  first: 'aku udah latihan minta maaf berkali-kali, tapi tetep aja gugup pas mau ngomong langsung 😭',
  second: 'jadi aku bikin bunga ini dulu, semoga kamu mau nerima yaa ♡',
  continueButton: 'lanjut ♡',
};

export const finale = {
  heading: 'Thank you for being my favorite person.',
  wish: 'Semoga setelah ini kita bisa lebih banyak ketawa, lebih sedikit overthinking, dan lebih sering bikin kenangan baik bareng-bareng.',
  love: 'i love you, always ♡',
  hugButton: 'peluk virtual dulu sini',
  rereadButton: 'baca suratnya lagi',
};

/**
 * Background music. (Browsers block sound until the visitor taps something,
 * so "autoplay" starts it on the "Buka suratnya" tap.)
 * - Leave `src` empty to use the built-in music box (an original melody
 *   generated in the browser — no audio file, no copyright issues).
 * - Or drop your own royalty-free file into `public/music/` and set
 *   e.g. `src: 'music/lily.mp3'`. If the file fails to load, the site
 *   falls back to the music box automatically.
 */
export const music = {
  /** Start the music automatically when "Buka suratnya" is tapped. */
  autoplayOnOpen: true,
  src: '',
  volume: 0.35,
  labelOn: 'matikan musik',
  labelOff: 'nyalakan musik',
};
