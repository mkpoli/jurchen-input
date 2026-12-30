# Materials

Every source this site draws on, every one found while looking for more, and what is still missing.
Retrieved 2026-11-05 unless noted.

## In use

| Source | Gives | Terms | Built by |
| --- | --- | --- | --- |
| [JurchenSources.txt](https://www.unicode.org/Public/18.0.0/ucd/JurchenSources.txt), Unicode 18.0 | radical and total strokes of 914 characters, source reference, 806 readings from Jin Qizong 1984, 30 numeric values | [Unicode Terms of Use](https://www.unicode.org/terms_of_use.html) | `scripts/build_jurchen_data.py` |
| Alari Jurchen Rime table, `Alari_jurc.dict.yaml` version 2026.05.29, schema version 2026.05.28, by Yehenara Ayasala, Sulfa and Tunggiya Uju, [朝花·夕拾 電子藏書閣](https://dorontu.com/#/cloud) folder 女真文资料/女真文rime输入法 | 1,502 stroke codes: 914 characters, 51 radicals, 537 variant sequences | none stated; published for readers to download and use | `scripts/build_jurchen_data.py` |
| Alari Xuwasun Jurchen, `AlariXuwasunJurchen-Regular（公测版）.otf`, name table version 0.000 of 2026-10-12, by Sulfa, Dooran and Raxon7, same site, folder 女真文资料/女真文字体 | glyphs for 914 + 51 code points, 537 variants through VS1–VS5 and ss01–ss05 | SIL OFL 1.1, stated in the font's name table | `scripts/build_jurchen_font.py`, `scripts/build_jurchen_shapes.py` |
| 金國語解, the glossary at the end of 『金史』卷135, 元至正 print as reproduced in the 百衲本, leaves 9a–13a ([National Taiwan University copy](https://commons.wikimedia.org/wiki/File:NTUL-9910005635_%E5%85%83%E8%87%B3%E6%AD%A3%E6%9C%AC%E9%87%91%E5%8F%B2_v.22_no.32.pdf), PDF pp. 143–151), and the 1529 print, same leaves ([National Library of Korea copy](https://commons.wikimedia.org/wiki/File:CNTS-00068140375_20_%E9%87%91%E5%8F%B2.pdf), PDF pp. 247–255); first text from [Chinese Wikisource](https://zh.wikisource.org/wiki/%E9%87%91%E5%9C%8B%E8%AA%9E%E8%A7%A3) | 125 Jurchen words in Chinese characters with their explanations, and six readings in which the prints differ | public domain | `data/jinshi_glossary/entries.tsv`, `variants.tsv`, `scripts/build_jinshi_glossary.py` |
| Daoerji and Hexige 道爾吉、和希格, 《女真譯語研究》, 1983; Jin Guangping and Jin Qizong, 《女真語言文字研究》, 1980; Jin Qizong 金啓孮, 《女真文辭典》, 1984 ([all in one Internet Archive item](https://archive.org/details/Khitan-et-Jurchen-languages)); Kiyose Gisaburo N., *A Study of the Jurchen Language and Script*, 1977; Aisin-Gioro Ulhicun 愛新覚羅烏拉熙春, 『愛新覚羅烏拉熙春女真契丹学研究』, 2009 (2009a), and 『明代の女真人―『女真訳語』から『永寧寺記碑』へ―』, 2009 (2009b) | which Jurchen words the glossary's words are identified with | cited, not redistributed | `data/jinshi_glossary/identifications.tsv` |
| [Plangothic P1](https://github.com/Fitzgerald-Porthmouth-Koenigsegg/Plangothic_Project), V2.9.5795 | the one character 𧹞 (U+27E5E) | SIL OFL 1.1 | subset by hand with fontTools |
| P. G. von Möllendorff, *A Manchu Grammar, with Analysed Texts*, Shanghai, 1892, §3 Numerals, pp. 6–7 ([scan on Internet Archive](https://archive.org/details/cu31924023341112/page/n17)) | the Manchu cardinal numerals 1–10, 20, 30–100 and 1,000–10,000; nothing on Jurchen | public domain | `data/manchu/numerals.tsv` |
| Noto Sans Mongolian, v3.103, from [Google Fonts](https://github.com/google/fonts/tree/main/ofl/notosansmongolian) | the Manchu alphabet, drawn as the font's OpenType shaping gives it | [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/notosansmongolian/OFL.txt) | `scripts/build_manchu_font.py` |
| Alari (Sulfa & Ayasala), 「没人给女真文做字体和输入法？那我们自己来」, [WeChat article](https://mp.weixin.qq.com/s/YaUP6bq4xt_18ywlRxCQpA), read from a copy of its text, since the page refuses automated fetches; its date was not seen | the stroke definitions on the Strokes page, the account of how the font and variants were made | cited | `app/pages/Strokes.svelte` |
| 柳突破, 「Alari 仿宋女真文字体快闪，庆祝女真文正式入U」, [Bilibili](https://www.bilibili.com/video/BV1odec6pEqp/), 2026-09-16 | points to the download site | cited | none |
| [WG2 N5261R](https://www.unicode.org/L2/L2024/24139-n5261r-jurchen-ideographs.pdf), Andrew West, Sun Bojun and the Zhonghua Ziku project, 2024-06-12, Table 3 | four characters written as the Chinese character of the same meaning in Jin inscriptions | cited | `data/etymology/origins.tsv` |
| Kiyose Gizaburō Norifu 清瀬義三郎則府, 「女真文字」, [地球ことば村](https://www.chikyukotobamura.org/muse/wr_easia_9.html), updated 2022-06-18 | figures of characters imitating Chinese regular script and of Jurchen beside Khitan large script; the two figures quoted on the Khitan page; the statement on numerals | cited; the two figures are quoted with attribution | `data/etymology/origins.tsv`, `app/pages/Khitan.svelte` |
| Andrew West, [One to Twenty in Jurchen, Khitan and Lute](https://www.babelstone.co.uk/Blog/2012/12/one-to-twenty-in-jurchen-khitan-and-lute.html), BabelStone blog, 2012-12-18 | a statement on numerals, that some follow the Chinese number and none plainly come from Khitan | cited | card text |
| Jin Guangping 金光平 and Jin Qizong 金啓孮, 《女真語言文字研究》, Wenwu Chubanshe, 1980, ch. 4 §1, pp. 56–57 ([PDF on Internet Archive](https://archive.org/download/Khitan-et-Jurchen-languages/%E5%A5%B3%E7%9C%9F%E8%AF%AD%E8%A8%80%E6%96%87%E5%AD%97%E7%A0%94%E7%A9%B6.pdf#page=67), the book's p. 56 is PDF p. 67) | characters altered from a named Chinese character, keeping its meaning or only its sound, with their readings; p. 57 lists characters shared with, or altered from, Jinxi Khitan characters | cited | `data/etymology/origins.tsv`, `app/pages/Khitan.svelte` |
| T. A. Kane, *The Sino-Jurchen Vocabulary of the Bureau of Interpreters*, 1989, tables 7–8, pp. 22–23 ([scan on Internet Archive](https://archive.org/details/Khitan-et-Jurchen-languages)) | Jurchen characters derived from Chinese through the Khitan large script (天 年 月 日), and from distorted Chinese characters (東 西 南 北); the four directions written with a stem and a suffix | cited, not redistributed | `app/pages/Khitan.svelte` |
| Yoshiike Koichi 吉池孝一 and Nakamura Masayuki 中村雅之, 「満洲文字の文字表をめぐって(7)―女真語と満洲語の bi と fi と pi―」, [KOTONOHA 243](https://kodaimoji.chowder.jp/pdf/pdf18/taidan243.pdf), 2023-02, pp. 92–109, retrieved 2026-11-10 | the ǰ, š and č spellings that the reading search folds with dʒ, ʃ and tʃ; the history of bi, fi and pi from Jurchen to Manchu | none stated; the PDF is free to read | `app/lib/reading.js`, `tests/data.test.js` |
| Andrew West, [Index to Jin Qizong's dictionary](https://www.babelstone.co.uk/Jurchen/JQZ1984_Index.html) | gloss and page, used to tie Kiyose's figures to code points | used as a lookup, not redistributed | `data/etymology/origins.tsv` |

| [WG2 N5207](https://www.unicode.org/wg2/docs/n5207-Jurchen.pdf), Andrew West, 2023-03-15 | Table 7: X-reference to Zhonghua Ziku PUA and draft code point. Table 6: BabelStone PUA kept as text | cited, not redistributed | `scripts/build_jurchen_encodings.py` |
| [WG2 N5261R](https://www.unicode.org/L2/L2024/24139-n5261r-jurchen-ideographs.pdf), Andrew West, Sun Bojun and the Zhonghua Ziku project, 2024-06-12 | Table 4: final code point to X-references and Jin 1984 entries, glyphs from the scan fonts, and the source sigla of each glyph form | cited, not redistributed | `scripts/build_jurchen_encodings.py`, `scripts/build_variant_sources.py` |
| [BabelStone Jurchen Berlin, Beijing, Toyo Bunko, Tianyige](https://www.babelstone.co.uk/Fonts/JurchenScan.html), Andrew West | the glyph at each Private Use code point, to read Table 4's images | downloaded at build time, not redistributed | `scripts/build_jurchen_encodings.py` |

SHA-256 of the files as downloaded:

- `Alari_jurc.dict.yaml`: `16952da9ea874bf2418fef63febdc8fca3e9322adab97c4a38181b0dd684bca4`
- `Alari_jurc.schema.yaml`: `5d53d3fd926b80bedfba7bbec5b9d7bdaf3c0104432f31039526f436fcfc1451`
- `AlariXuwasunJurchen-Regular.otf`: `41c71fc276e80044034e9719779c7cbcb2ec9f4329e49eae9e37d27b06469df7`
- `NotoSansMongolian-Regular.ttf`: `caea465b44ff4a2c0ab7bc4a2da4abcb1cf10658d70c5e49f08c9e07ae589c3a`

Unicode's text says the chart's representative glyphs are not prescriptive, and the article says the
font is a mechanical restyling of the forms in the encoding proposal: its forms are the proposal's
reading of the sources, in a Fangsong dress, and neither claims to reproduce an inscription or
manuscript. The article also says the table "continues" the five-stroke method of an earlier Rime
scheme attributed to 中华字库; the table's own header says its three authors compiled it. Whether any
of its codes were copied from that scheme could not be checked here.

Corrections made in the build, both in `scripts/build_jurchen_data.py`:

- The table's row for U+18FF3 U+FE01 has a stray U+FE00 at the end of its code `phhsz`; it is removed.
- The table's row `□ szh` is the font's placeholder glyph, and is dropped.

Variant sequences: `StandardizedVariants.txt` of Unicode 18.0 has no Jurchen entries, and §18.13 of
the core specification does not mention them. The sequences here are Alari's convention. In the font,
each of the 537 agrees with the matching style set (`ss01`–`ss05`); this was checked on the font's own
tables.

Each form's source sigla come from Table 4 of N5261R, whose glyph column and source column run in the
same order as the base form and VS1–VS5. The 914 base forms and 537 variants match its 1,451 glyph
forms one for one. `data/variants/sources.tsv` records the sigla and the PDF page of each form;
`data/variants/sigla.tsv` gives each siglum's name. The images themselves are not copied: each card
links to the Table 4 page that prints them. U+18EBE has no siglum in Table 4; note 14 there describes
it as occurring on two Jin bronze mirrors.

## Manchu numerals

Each numeral's card gives the Manchu word for the same number, in Möllendorff's letters and in the
Manchu script. Only the 30 characters whose value Unicode records have one.

- The words are the cardinals in Möllendorff 1892, pp. 6–7. 11–19 are compounds there (`juwan emu`,
  `juwan juwe`, …) except `tofohon` for 15, while Jin Qizong's readings for the Jurchen characters are
  single words (`omʃo`, `dʒïrxon`, …); the card shows the Manchu form for the value, not a cognate.
- That grammar prints no script, so the script spelling of each word comes from its Manchu entry in
  [Wiktionary](https://en.wiktionary.org/wiki/Category:Manchu_lemmas) (CC BY-SA), variation selectors
  included (`duin`, `dehi`, `tanggū`). `nadan` has no entry in the script; its script is the form its
  romanization entry points to, `ᠨᠠᡩᠠᠨ`.
- Noto Sans Mongolian is the face that draws them. Its `unicode-range` is the Manchu block, so the
  browser fetches it only when a card with a Manchu word opens.

## Older encodings

`data/encodings/legacy-map.tsv` has one row for each Private Use code point and `characters.tsv` one row for each character. `SOURCES.txt` pins the digests of the PDFs and fonts.

- **Zhonghua Ziku PUA** (U+F1C6E onward, the ZHZKCHIN-jurc font). 1,379 code points through N5207's Table 7 and N5261R's X-references. 1,377 name one character. Two are marked ambiguous: U+F1D52 stands for X-0231 and X-0232, listed under U+18E99 and U+18EA6, and U+F1E65 for X-0511, listed under both U+18F41 and U+18F87, which N5261R cross-references.
- **BabelStone PUA** (U+E002 to U+E6FB, the four scan fonts, which West says share the code points of his private font). 780 code points. N5261R's Table 4 prints the fonts' glyphs as images, so each image is matched to its font's glyphs. 775 are matched at a similarity of 0.8 or more with one character each, and N5207's Table 6, which keeps many of the same glyphs as text, agrees on 771 of the 773 it can check.
  - The other two (U+E42E, U+E6FB) follow the image: looked at side by side, each glyph is the character Table 4 prints it under, and the draft row points elsewhere.
  - U+E6F4 draws two characters: U+18F70 in Tianyige and U+1905C in Toyo Bunko.
  - 2 are known only from Table 6 text (U+E0DC → U+18E8C, U+E2E8 → U+18FEB).
  - 2 have no Unicode 18 character: U+E63B is a scribal miswriting of U+E0BF (U+18E79) in *goro* ‘far’ (N5207 Table 6 Note 21) and is not encoded in N5261R Table 4; U+E6F3 appears only in Jurchen Toyo Bunko and is absent from N5207 Table 6 and N5261R Table 4.
- **N5207 draft code points** are listed per character. They fall in the same block as the final code points and mean different characters, so nothing converts them and the site does not search them.
- **Forms.** A legacy code names a glyph, and several can share one character. N5261R does not tie an X-reference to one of Alari's variant selectors, so that link is left open.
- **Jurchen Small.** Its nine Private Use code points overlap the scan fonts' range and are a different script, encoded in Unicode's Khitan Small Script block. They are not tabulated here.
## Character origins

`data/etymology/origins.tsv` and `data/etymology/khitan_jurchen.tsv` hold only what a source states of a named character: 39 characters. Everything else on the card says no source is available, which says nothing about whether one exists in print. `khitan_jurchen.tsv` is shared with `khitan-input` (`data/large/khitan_jurchen.tsv`) and exported to `app/public/data/khitan-jurchen.json`. Records distinguish visual comparisons (`khitan`, Kiyose 2022) from reported derivations (`khitan-altered` for meaning-bearing forms and `khitan-sound` for phonetic borrowings, Jin and Jin 1980 pp. 57–58; Kane 1989 Table 7), and carry the BabelStone Khitan Large Glyphs Private Use counterpart and Liu & Wang (2004) number where unambiguously identified (rendered lazily via `BabelStoneKhitanLargeGlyphs.woff2` and linked to `khitan.mkpo.li`).

- **Jin and Jin 1980, pp. 56–58** gives 37 pairs of a Chinese character and a handwritten Jurchen form with its reading on pp. 56–57 (29 recorded; eight left out for no reading match or no clear shape: 南, 京, 其, 何, 太, 五, 志 and 先). On pp. 57–58 it lists characters shared with or altered from Khitan large-script forms: `U+18E16` 天 (`U+E000`), `U+19012` 年 (`U+E018`), `U+18F7A` 日 (`U+E0C9`), `U+190FA` 月 (`U+E0C6`), `U+18EEC` 時 (`fo` ← `U+E039` `po`/`pho`, Liu and Wang 2004 #110), `U+18FBD` (`ʃï` ← `U+E157` `ʃi`, Liu and Wang 2004 #55), and the numerals `U+1904A` 二, `U+19129` 三, `U+18E4F` 十. Kane (1989, Tables 10–11, p. 24) reproduces the same two shape lists explicitly as visual near-identities rather than derivations. Each tie to a code point is this site's work.
- **Unresolved Khitan candidates (issue #16):** Of the contributor-suggested candidates (`一, 二, 三, 十, 三十, 四十, 百, 萬, 國`), `二`, `三`, and `十` are listed as altered from Khitan large script in Jin and Jin (1980, p. 57) and as visual near-identities in Kane (1989, Table 11, p. 24). `國` (`U+18F78`) is derived from Chinese `國` in both Jin and Jin (p. 56) and Kane (Table 8, p. 22). `一`, `三十`, `四十`, `百`, and `萬` have no published Khitan derivation in Jin and Jin (pp. 56–58) or Kane (pp. 21–24) and are left unresolved.
- **Table 3 of N5261R** names its four characters by code point.
- **Kiyose's figures** print glyphs with a Chinese gloss and no code point. Each was tied to a code point through West's index of Jin 1984, gloss and page leading to a reading, and the glyph then compared by eye with the Alari form. The tie is this site's work. U+18E16 differs most: the figure has the semi-cursive Ming form N5261R describes.
- **Left out of Kiyose's figures:** 金 and 枝, where the index leads to a character with another shape, and 生, 未, 蒙 and 太, where it leads to none. His 春夏秋冬, 東西南北 and bun/bitxə examples are also out, for lack of a reliable tie to a code point; the seasons and directions are quoted as printed on the Khitan page, without code points.
- **Numerals.** Kiyose says all are modified Chinese characters, naming none. West (2012) says the forms are not obviously from Khitan and that some follow the Chinese number, without saying what the rest come from. Kane 1989, Table 6 sets them side by side ([scan on BabelStone](https://www.babelstone.co.uk/Jurchen/Kane_21.jpg)). The card reports both and assigns no individual source.
- **Jin and Jin 1980, pp. 57–58** list characters taken from or altered from the Khitan large script, as glyphs with no readings. The two lists on p. 57 are read for the Khitan page; p. 58 is not. Ch. 4 §2 (pp. 66–107) follows changes of form. Pp. 59–62 give meanings for logographs and a list of phonograms.
- **Not read for this table:** Jin Qizong 1984. It is in [the same Internet Archive item](https://archive.org/details/Khitan-et-Jurchen-languages) as Kane 1989, whose pp. 21–24 are read for the Khitan page, and as 《女真译语研究》.

## The glossary of the 金史

`data/jinshi_glossary/` holds three tables, joined by entry number.

- **`entries.tsv`**: the 125 entries in the order of the book, with section, leaf, headword and the printed text, without punctuation. `note` holds a remark the book makes on two entries at once, after the second of them. The prints agree line for line, so one leaf serves both. The text is that of the 至正 print. Its 百衲本 postscript counts 80 卷 of the original cutting and 55 recut; which of the two 卷135 is was not established. The changed transcriptions of the Qianlong revision are not used.
- **`variants.tsv`**: readings of the 1529 print that differ. Differences of character form alone (无 and 無, 強 and 强) and worn characters are left out.
- **`identifications.tsv`**: a row for each scholar who identifies a word with Jurchen script. `spelling` holds the Jurchen characters, empty where they could not be read from the book, `attested` where the word stands, `page` the printed page. `status` is `uncertain` where the author is in doubt or finds the sounds far apart. 44 entries have a row. A surname has one where the author names it as the word written, even without citing the glossary. The dictionary’s 紇石烈 stands under 乞石烈, which is 紇石烈 in the 1529 print. Daoerji and Hexige identify surnames through the meaning of the Chinese surname, as 蒲察, 李 “plum”. For 呵不哈, 田, Daoerji and Hexige (p. 61) take 田 as chosen for its sound, that of 天 “heaven”. The books print no code points: each character was matched here by shape and reading, doubtful ones against Jin Qizong's dictionary.

散亦孛 is divided from 奇男子 as in the standard punctuation. Sun Bojun 孫伯君 and Nie Hongyin 聶鴻音 (《契丹語研究》, 2008, p. 100) divide 散亦孛奇 from 男子.

Surnames were looked up through [West’s index of the dictionary](https://www.babelstone.co.uk/Jurchen/JQZ1984_Index.html) and read on its pages. Jin and Jin 1980 give several of the same surnames; the dictionary stands for both. The peak, 哈丹, is numbered on p. 50 of Aisin-Gioro 2009a and drawn on p. 43.

Three proposals are left out. Tamura Jitsuzō 田村實造 (「大金得勝陀頌碑の研究（上）」, 『東洋史研究』 2-5, 1937, p. 429) thinks 阿息保 may resemble a word on the stele whose first character he cannot read. Daoerji and Hexige set 粘罕 beside the word for heart and compare it with Manchu *niyaman* instead (p. 148), and say the sounds of 阿里喜 do not match (p. 144). Comparisons with Manchu alone, as many in Sun and Nie 2008, are left out too, since they name no Jurchen characters. Sun Bojun’s 《金代女真語》 (2004) was not consulted, so an entry without an identification may have one in print.

## Jurchen records in Joseon sources

`data/joseon_records/` holds two tables, joined by entry number and built into `app/public/data/joseon-records.json` by `scripts/build_joseon_records.py`.

- **`entries.tsv`**: 47 Jurchen lexical glosses, toponyms, official titles, clan names, and personal names extracted verbatim from [『龍飛御天歌』卷第一](https://zh.wikisource.org/wiki/%E9%BE%8D%E9%A3%9B%E5%BE%A1%E5%A4%A9%E6%AD%8C/%E5%8D%B7%E7%AC%AC%E4%B8%80) (1447, preserving the original 訓民正音 Hangul transcriptions) and [『朝鮮王朝實錄』](https://zh.wikisource.org/wiki/%E6%9C%9D%E9%AE%AE%E7%8E%8B%E6%9C%9D%E5%AF%A6%E9%8C%84) (太祖實錄總序・四年十二月十四日, 世宗實錄地理志・咸吉道・二十年・二十二年, 世祖實錄六年・十三年, 成宗實錄二十二年, 燕山君日記三年, 中宗實錄十五年・二十三年, 宣祖實錄二十九年・三十九年・修正實錄四十年), with Ming–Qing Chinese transcription counterparts (`zh_alt`) where attested in 『明實錄』, 『滿洲實錄』, and 『清史稿』. Coverage of 『龍飛御天歌』 is currently limited to 卷第一 as transcribed on Chinese Wikisource.
- **`identifications.tsv`**: cross-references from 8 entries to attested Unicode 18.0 Jurchen characters in `JurchenSources.txt` (Jin 1984) and Aisin-Gioro 2009b, with tentative links marked `uncertain`. Entries without an attested Jurchen script form carry no script column.

## Found, not used

- Unicode code charts [U18E00](https://www.unicode.org/charts/PDF/U18E00.pdf), [U191A0](https://www.unicode.org/charts/PDF/U191A0.pdf): the embedded font is `ZHZKCHINjurcunicode`. [Unicode's font page](https://www.unicode.org/charts/fonts.html) says chart fonts may not be extracted or reused without the owner's licence.
- [Xebec33/jurchen_wubi](https://github.com/Xebec33/jurchen_wubi), GPL-3.0, 2026-08-17: a Wubi 86 scheme, encoded entirely in the Private Use Area.
- [BabelStone Jurchen Small](https://www.babelstone.co.uk/Fonts/JurchenSmall.html), v1.000 of 2023-04-25: nine Private Use glyphs of the Jurchen small script.
- [Index to Jin Qizong's dictionary](https://www.babelstone.co.uk/Jurchen/JQZ1984_Index.html), Andrew West: an edited transcription of the 1984 index, with a Chinese gloss for each word and its pages. A lead for meanings, not used yet: tying a word to a character needs the dictionary's entries.
- GNU Unifont: the same issue reports draft glyphs in 17.0.05 removed in 18.0.01. Not checked directly.
- Noto: the same issue found no Noto face mapping these code points as of 2026-10-09.
- [English Wiktionary, Jurchen lemmas](https://en.wiktionary.org/wiki/Category:Jurchen_lemmas): about twenty entries, in Latin letters with images of the script. Tying them to code points through a shared reading would be guesswork, so they are left out.

## Missing

- **Meanings.** Glosses exist in print (Jin and Jin 1980, Jin Qizong 1984, Kiyose 1977, Kane 1989) and no open table ties them to these code points. Only Unicode's numeric values are shown.
- **Attested lines.** Alari announces work on the extant texts. No open transcription at these code points was found.
- **Other faces.** Alari announces a Song face and others. The site has one face until they exist.
- **Measured drawing search.** Only one face exists, so a drawing cannot be tested against a second design, and no real handwriting has been collected.
