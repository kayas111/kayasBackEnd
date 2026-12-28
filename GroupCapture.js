window.groupContacts = new Set();


window.captureGroupContacts = function () {

    const elements = document.querySelectorAll(
        '[data-testid="cell-frame-title"] span[title]'
    );

    elements.forEach(el => {

        const phone = el.getAttribute("title")?.trim();

        if (phone && /^\+?\d[\d\s()-]{7,}$/.test(phone)) {

            window.groupContacts.add(phone);
           // console.log([...window.groupContacts].join(", "));

        }

    });

    console.log(
        "Unique contacts collected:",
        window.groupContacts.size
    );
};


window.groupObserver = new MutationObserver(() => {

    window.captureGroupContacts();

});


window.groupObserver.observe(document.body, {

    childList: true,
    subtree: true

});


window.captureGroupContacts();

console.log("WhatsApp contact scraper started!");


//Copy to clip board
copy([...window.groupContacts].join(", "));