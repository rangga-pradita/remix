export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#e5e5e5",
        fontFamily: "Arial"
      }}
    >
      <div
        style={{
          background: "white",
          width: "500px",
          padding: "30px",
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
          color : "#1f2937",
        }}
      >
        <img
          src="/profile.png"
          alt="profile"
          style={{
            width: "130px",
            height: "130px",
            borderRadius: "50%",
            objectFit: "cover"
          }}
        />

        <h1 style={{marginTop: "15px" }}>Rangga pradita</h1>
        <p style={{  marginBottom: "20px" }}><br/>
          FrontEnd Developer Student JayJay
        </p>
        <hr/>

        <p style={{ marginTop: "10px", textAlign: "left" }}>
          Hallo! perkenalakan Saya Rangga Pradita yang sedang belajar penggembangan web menggunakan React dan Next.js
          dan sekarang saya sedang belajar menggunakan Remix dengan react-router.
        </p>
        <div style={{ textAlign: "left", marginTop: "20px" }}>
          <h3>Hobby</h3>

          <ul style={{ paddingLeft: "20px", listStyleType: "disc" }}>
            <li>Programming</li>
            <li>Membaca</li>
            <li>Bermain Game</li>
          </ul>
        </div>
        <div style={{ textAlign: "left", marginTop: "20px" }}>
          <h3>Pengalaman</h3>
          
           <ul style={{ paddingLeft: "25px", listStyleType: "disc" }}>
            <li>Content Moderator</li>
            <li>AI Trainer</li>
            <li>Data Labeler</li>
           </ul>
        </div>

      </div>
    </main>
  );
}