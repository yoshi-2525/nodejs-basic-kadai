const url = 'https://jsonplaceholder.typicode.com/users';


// 外部データを取得
async function fetchData() {
    try{
        console.log('ユーザーデータの取得を開始します。');
        const srcData = await fetch(url);
        const data = await srcData.json();

        console.log('データ取得が完了しました。取得件数：' + data.length);
        console.log('ユーザ一覧' );
        for (const user of data){
            console.log(user.name);
        } 
        console.log('ユーザーデータの取得が終了しました。');
    } catch(error){
        console.log('エラー発生');
    }
}



// 外部データを取得
console.log('fetchData()関数を実行します。');
fetchData();
console.log('fetchData()関数を実行しました。');

// 100ミリ秒ごとにメッセージを表示
let count = 1;
const interval = setInterval(() => {
  console.log(`別の処理を実行中... ${count++}`);
  if (count > 10) clearInterval(interval);
}, 100);
