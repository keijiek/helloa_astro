require("dotenv").config();

const FtpDeploy = require("ftp-deploy");
const ftpDeploy = new FtpDeploy();

const config = {
  user: process.env.FTP_USER,
  password: process.env.FTP_PASSWORD,
  host: process.env.FTP_HOST,
  port: 21,
  localRoot: __dirname + "/dist",
  remoteRoot: "/",
  include: ["*", "**/*"],
  deleteRemote: false,
  forcePasv: true,
  exclude: [".user.ini", ".htaccess", ".ftp-deploy-sync-state.json"],
};

ftpDeploy
  .deploy(config)
  .then((res) => console.log("Finished:", res))
  .catch((err) => console.error(err));
