const { Client } = require("ssh2");

const jumpConfig = {
  host: "103.167.12.53",
  port: 22,
  username: "root",
  password: "@#Tim1t42026",
  readyTimeout: 30000,
};

const targetConfig = {
  host: "192.168.1.101",
  port: 22,
  username: "hnf",
  password: "@programmer",
  readyTimeout: 30000,
};

function runRemoteCommand(cmd) {
  return new Promise((resolve, reject) => {
    const jumpClient = new Client();

    jumpClient.on("ready", () => {
      console.log("[JUMP] Connected to 103.167.12.53 (root)");
      jumpClient.forwardOut(
        "127.0.0.1",
        12345,
        targetConfig.host,
        targetConfig.port,
        (err, stream) => {
          if (err) {
            jumpClient.end();
            return reject(err);
          }

          const targetClient = new Client();
          targetClient.on("ready", () => {
            console.log("[TARGET] Connected to 192.168.1.101 (hnf)");
            targetClient.exec(cmd, (err, stream) => {
              if (err) {
                targetClient.end();
                jumpClient.end();
                return reject(err);
              }

              let stdout = "";
              let stderr = "";

              stream.on("close", (code, signal) => {
                targetClient.end();
                jumpClient.end();
                resolve({ code, signal, stdout, stderr });
              });

              stream.on("data", (data) => {
                stdout += data.toString();
                process.stdout.write(data);
              });

              stream.stderr.on("data", (data) => {
                stderr += data.toString();
                process.stderr.write(data);
              });
            });
          });

          targetClient.on("error", (err) => {
            jumpClient.end();
            reject(err);
          });

          targetClient.connect({
            sock: stream,
            username: targetConfig.username,
            password: targetConfig.password,
          });
        }
      );
    });

    jumpClient.on("error", (err) => reject(err));
    jumpClient.connect(jumpConfig);
  });
}

const command = process.argv.slice(2).join(" ") || "uname -a && pwd && whoami && ls -la";

console.log("Running remote command:", command);
runRemoteCommand(command)
  .then((res) => {
    console.log(`\n[EXIT CODE]: ${res.code}`);
    process.exit(res.code || 0);
  })
  .catch((err) => {
    console.error("[ERROR]:", err);
    process.exit(1);
  });
