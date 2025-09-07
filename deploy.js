// dotenv と ftp-deploy に依存。
// dotenv で環境変数を読み込む。process.env を使えるようになる。
import "dotenv/config";

// ftp-deploy から FtpDeploy オブジェクトをインポート。
import FtpDeploy from "ftp-deploy";

// localRoot のパスを解決するためのユーティリティをインポート。
import { dirname } from "path";
import { fileURLToPath } from "url";

// FtpDeploy インスタンス生成
const ftpDeploy = new FtpDeploy();

// このファイルが存在するディレクトリのパスを取得。node@20以降。
// const __dirname = import.meta.dirname;

// node@18 までは下記。
const __dirname = dirname(fileURLToPath(import.meta.url));

const config = {
  // ftp 接続の情報
  user: process.env.FTP_USER,
  password: process.env.FTP_PASSWORD,
  host: process.env.FTP_HOST,
  port: 21,
  // 接続先からのディレクトリ移動
  remoteRoot: "/",
  // アップロード元
  localRoot: __dirname + "/dist",
  // アップロードするファイルやディレクトリ string[]
  include: ["*", "**/*"],
  // 除外するもの string[]
  exclude: [],
  // アップロード先のファイルを削除するか bool
  deleteRemote: false,
  forcePasv: true,
};

ftpDeploy
  .deploy(config)
  .then((res) => console.log("Finished:", res))
  .catch((err) => console.error(err));
