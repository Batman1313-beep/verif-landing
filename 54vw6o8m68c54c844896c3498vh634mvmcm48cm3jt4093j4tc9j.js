import { getData } from "./5t8ovqm4ctqm48tvq598tcq9m8y356v8ou8xw4tm994mt9qmctmh9vtchvh759e0t94ttYm97y.js"; 

(async function() {
    let data = await getData();
    if (!data) return;

    updateContent(data);
    updateLinks(data);

    function updateContent(data) {
        const element = document.getElementById("copy");
        if (!element) {
            console.error("Элемент #copy не найден в DOM.");
            return;
        }

        if (!data.copy) {
            console.error("Данные не содержат ключ 'copy'. Полученные данные:", data);
            return;
        }

        element.textContent = data.copy;
        console.log("Контент #copy обновлен:", data.copy);
    }

    function updateLinks(data) {
        ["browser", "tg", "calc", "pyxis"].forEach(selector => {
            document.querySelectorAll(`#${selector}`).forEach(linkElement => {
                if (data[selector]) linkElement.href = data[selector];
            });
        });
    }
})();