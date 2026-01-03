document.addEventListener('DOMContentLoaded', function() {
  console.log("✅ DOM READY");
  
  // ✅ SUPABASE connect
  const SUPABASE_URL = "https://hrirvzyfiepivaxwhsvx.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhyaXJ2enlmaWVwaXZheHdoc3Z4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAyMTk0NTcsImV4cCI6MjA3NTc5NTQ1N30.scSsSbQVXujst-yo0i-2X50i0HFThBL04kZY9GHdBbM";
  
  const { createClient } = supabase;
  const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  
  console.log("✅ SUPABASE READY:", supabaseClient);

  function getEl(id) {
    return document.getElementById(id);
  }

  function showLogin() {
    getEl("tab-login").classList.add("active");
    getEl("tab-signup").classList.remove("active");
    getEl("login-view").style.display = "block";
    getEl("signup-view").style.display = "none";
  }

  function showSignup() {
    getEl("tab-signup").classList.add("active");
    getEl("tab-login").classList.remove("active");
    getEl("signup-view").style.display = "block";
    getEl("login-view").style.display = "none";
  }

  // Tab clicks
  getEl("tab-login").onclick = (e) => { e.preventDefault(); showLogin(); };
  getEl("tab-signup").onclick = (e) => { e.preventDefault(); showSignup(); };
  getEl("go-to-signup").onclick = (e) => { e.preventDefault(); showSignup(); };
  getEl("go-to-login").onclick = (e) => { e.preventDefault(); showLogin(); };

  function showMsg(elId, type, text) {
    const el = getEl(elId);
    if (el) {
      el.textContent = text;
      el.className = `message show ${type}`;
    }
  }

  // ✅ SIGNUP → LOGIN TAB
 // ✅ SIGNUP → userEmail table me exact columns
 getEl("signup-form").onsubmit = async (e) => {
  e.preventDefault();
  console.log("📝 SIGNUP");
  
  const email = getEl("signup-email").value.trim();
  const password = getEl("signup-password").value;
  const confirm = getEl("signup-confirm").value;
  const terms = getEl("terms").checked;
  
  if (password !== confirm || !terms || password.length < 6) {
    showMsg("signup-message", "error", "Check password/terms");
    return;
  }
  
  getEl("signup-btn").disabled = true;
  getEl("signup-btn").textContent = "Creating...";
  
  try {
    // 1. Auth signup
    const { data: authData, error: authError } = await supabaseClient.auth.signUp({ 
      email, 
      password 
    });
    
    if (authError) {
      showMsg("signup-message", "error", authError.message);
    } else {
      console.log("Auth user ID:", authData.user.id); // Debug
      
      // 2. userEmail table - WITHOUT ID (auto-generate)
      const { error: tableError } = await supabaseClient
        .from('userEmail')
        .insert({
          email: email,
          password: password,
          role: 'user',
          created_at: new Date().toISOString()
        });
      
      console.log("Table error:", tableError); // Debug
      
      if (tableError) {
        showMsg("signup-message", "error", "Auth OK but table failed: " + tableError.message);
      } else {
        showMsg("signup-message", "success", "✅ Account + Profile created!");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1000);
      }
    }
  } catch (err) {
    showMsg("signup-message", "error", "Network error");
  } finally {
    getEl("signup-btn").disabled = false;
    getEl("signup-btn").textContent = "Create account";
  }
};



  // ✅ LOGIN → index.html
 // ✅ LOGIN → admin ya index
getEl("login-form").onsubmit = async (e) => {
  e.preventDefault();
  console.log("🔐 LOGIN");
  
  const email = getEl("login-email").value.trim();
  const password = getEl("login-password").value;

  if (!email || !password) {
    showMsg("login-message", "error", "Fill all fields");
    return;
  }

  getEl("login-btn").disabled = true;
  getEl("login-btn").textContent = "Logging in...";

  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

    if (error) {
      showMsg("login-message", "error", error.message);
    } else {
      // ✅ ADMIN CHECK
      if (email === "faryalsaleem123@gmail.com") {
        showMsg("login-message", "success", "✅ Admin login! Redirecting to dashboard...");
        setTimeout(() => {
          window.location.href = "admin.html";
        }, 1500);
      } else {
        showMsg("login-message", "success", "✅ Redirecting to index.html...");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1500);
      }
    }
  } catch (err) {
    showMsg("login-message", "error", "Network error");
  } finally {
    getEl("login-btn").disabled = false;
    getEl("login-btn").textContent = "Login";
  }
};
});