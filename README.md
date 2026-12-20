# CAWname 一括ミント

QL1でCAWnameを1回の署名で最大20個ずつまとめてミントするマルチコールコントラクトとツールサイト。デプロイした本人のアドレスだけが使えます（`bulkMint` は `onlyOwner`）。コミュニティによる開発・非公式。

## 仕組み（オンチェーン確認済み 2026-12-20）

- ミント先はCawName本体ではなくミンター `0xFC2f8743E3b09a6c973B114c3a082433e974eD9f` の `mint(string)`（selector `0xd85d3d27`）
- ミント代はCAW `0xd2140E16aDf37194036865E90BbCA1139b739d0D` をミンターへapproveし、ミンターが `transferFrom` でデッドアドレスへバーン
- コスト: 1文字1兆 / 2文字2400億 / 3文字600億 / 4文字60億 / 5文字2億 / 6文字2000万 / 7文字1000万 / 8文字以上100万 CAW
- NFTは `msg.sender` にミントされるため、マルチコール側で受けて呼び出し者へ転送する
- 1ミント約241kガス、QL1ブロックガス上限10M → 1バッチ20個（約550万ガス）が安全圏、上限目安30個
- 取られていた名前はスキップし、その分のCAWを返金する（try/catch）

## ファイル

- `CawNameBulkMinter.sol` — コントラクト（evmVersion paris、QL1はpre-ShanghaiでPUSH0不可）
- `artifact.json` — ABI＋バイトコード（solc 0.8.26、optimizer 200）
- `docs/index.html` — ツールサイト（デプロイ用ページ兼用、候補65,910個入り（数字のみ8,667＋英字含む57,243））
- `enumerate.js` — 数字候補の列挙
- `generate-alpha.js` / `alpha-candidates.json` — 英字含む6〜7文字候補の生成（繰り返し・回文・階段・英単語・キーボード配列・42/888/420系など57,391個）
- `filter-taken.js` / `free-candidates.json` — 全名前列挙（totalSupply 4,088）で取得済みを除外した空き候補65,910個（2026-12-20時点、英字候補は148個が取得済み）
- `compile.js` — コンパイル

## 検証

- デプロイ `eth_estimateGas` 成功: 815,004ガス（QL1実RPC、owner制限追加後）
- モックでowner以外が `bulkMint` すると `only owner` でrevertし、ownerは正常にミントできることを確認
- モック（MockCAW/MockMinter/MockName）でbulkMint検証: 取得済み名前のスキップ＋返金、NFT転送、残高ゼロを確認
- 候補全65,910個の合計コストは約1兆151.7億CAW（6文字35,607個×2000万＋7文字30,303個×1000万）。全部取るにはCAWが大量に必要なので、ツールはレア度・コスパ順に上位から選択する形
