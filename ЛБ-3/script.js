let count = 0;
const result = document.querySelector('#value');
document.querySelector('#clicks').addEventListener('click', () => {
    count += 1;
    result.value = count;
    console.log(count);
});
