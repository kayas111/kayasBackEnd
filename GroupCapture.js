
//initialization

window.groupContacts = new Set();

window.captureGroupContacts = function () {
    document.querySelectorAll(
        '[data-testid="cell-frame-title"] span[title]'
    ).forEach(el => {
        const phone = el.getAttribute("title")?.trim();

        if (phone && /^\+?\d[\d\s()-]{7,}$/.test(phone)) {
            window.groupContacts.add(phone);
        }
    });

    console.log(
        "Unique contacts captured:",
        window.groupContacts.size
    );
};

window.captureGroupContacts();


//Accumlate
captureGroupContacts()

//Copy to clip board
copy([...window.groupContacts].join(", "));