window.addEventListener('load', () => {
    let passed = 0;

    const runTest = (id, checkFn) => {
        const box = document.getElementById(id);
        try {
            if (checkFn()) {
                box.classList.add('pass');
                passed++;
            } else {
                box.classList.add('fail');
            }
        } catch (e) {
            box.classList.add('fail');
        }
    };

    // Test 1
    updateTitle();
    runTest('q1', () => document.getElementById('title-text').innerText === "Project Complete");

    // Test 2
    runTest('q2', () => {
        const res = getSquareArea(5);
        document.getElementById('q2-out').innerText += res;
        return res === 25;
    });

    // Test 3
    applyBorder();
    runTest('q3', () => document.getElementById('border-box').style.border.includes("dashed"));

    // Test 4
    runTest('q4', () => {
        const res = getCompanyCity();
        document.getElementById('q4-out').innerText = res;
        return res === "New York";
    });

    // Test 5
    removeWarning();
    runTest('q5', () => document.getElementById('warning-box').style.display === "none");

    // Test 6
    addSpan();
    runTest('q6', () => document.getElementById('span-container').querySelector('span') !== null);

    // Test 7
    addShadow();
    runTest('q7', () => document.getElementById('shadow-box').style.boxShadow !== "");

    // Test 8
    runTest('q8', () => {
        const res = sayHello("Alex");
        document.getElementById('q8-out').innerText = res;
        return res === "Welcome, Alex!";
    });

    // Test 10
    runTest('q10', () => {
        const res = calculator.double(4);
        document.getElementById('q10-out').innerText = res;
        return res === 8;
    });

    // Test 12
    runTest('q12', () => {
        const res = countItems();
        document.getElementById('q12-out').innerText += res;
        return res === 3;
    });

    // Test 13
    updateImage();
    runTest('q13', () => document.getElementById('profile-img').src.includes("placeholder"));

    // Test 21
    highlight();
    runTest('q21', () => document.getElementById('highlight-me').classList.contains('yellow-bg'));

    // Test 23
    colorParent();
    runTest('q23', () => document.getElementById('parent-node').style.backgroundColor === "pink");

    // Update scoreboard
    document.getElementById('pass-count').innerText = passed;
});
