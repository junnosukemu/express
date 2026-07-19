# 第15回レポート バックエンド

MongoDBの `notes` データベースにある `notes` コレクションを読み取り、Vue側へJSONを返すExpressアプリです。フロントエンドとバックエンドを別々に配置する、講義資料の構成に合わせています。

## このリポジトリの役割

- APIの公開口は `GET /notes_from_b` です。
- MongoDB接続とデータ取得は `lib/` にまとめています。
- 画面側の実装は [junnosukemu/vue](https://github.com/junnosukemu/vue) に分けています。

MongoDBの接続文字列はソースに書かず、`.env` の `MONGODB_URI` から読み込みます。実際の `.env` はGitの管理対象外です。

## 起動方法

```bash
npm install
cp .env.example .env
```

`.env` の `MONGODB_URI` を実習環境の値に変更した後、必要ならサンプルデータを登録して起動します。

```bash
npm run seed
npm start
```

既定の待受ポートは `30000` です。起動後、`http://localhost:30000/notes_from_b` でJSONを確認できます。

## 確認

```bash
npm test
```

テストは実際のHTTP入口を通し、MongoDBから取得したデータをそのままJSONで返すことと、取得失敗時にJSONエラーを返すことを確認します。テスト中は実習用MongoDBへ接続しません。
