
document.addEventListener("DOMContentLoaded", () =&gt; {
const counters = document.querySelectorAll(".counter");
const speed = 200; // The lower the slower

counters.forEach(counter =&gt; {
const updateCount = () =&gt; {
const target = +counter.getAttribute("data-target");
const count = +counter.innerText;

const inc = target / speed;

if (count &lt; target) {
counter.innerText = Math.ceil(count + inc);
setTimeout(updateCount, 15);
} else {
counter.innerText = target;
}
};

updateCount();
});
});

