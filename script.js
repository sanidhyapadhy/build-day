const enableBtn = document.getElementById("enable");
const notifyBtn = document.getElementById("notify");

enableBtn.onclick = () => {
    Notification.requestPermission().then(permission => {
    alert("Permission: " + permission);
  });
};

notifyBtn.onclick = () => {
  if (Notification.permission === "granted") {
    new Notification("Hey there, We've Build Day Session Today!");
  } else {
    alert("Notifications is disabled. Please enable it!");
  }
};