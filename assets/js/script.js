var currentPage = 1;
var linksPerPage = 10;
var links = [
    { text: "Portfolio", url: "https://nitinjangir013.github.io/portfolio" },
    { text: "Auto fill address", url: "https://nitinjangir013.github.io/auto-fill-address" },
    { text: "3D-Christmas-Tree", url: "https://nitinjangir013.github.io/3D-Christmas-Tree" },
    { text: "Calculator", url: "https://nitinjangir013.github.io/Calculator" },
    { text: "iPhone Music Player Web App", url: "https://nitinjangir013.github.io/iPhone-Music-Player-Web-App/" },
    { text: "Calander-UI-design", url: "https://nitinjangir013.github.io/Calander-UI-design/" },
    { text: "Remote-UI", url: "https://nitinjangir013.github.io/Remote-UI/" },
];

function displayLinks(page) {
    var startIndex = (page - 1) * linksPerPage;
    var endIndex = startIndex + linksPerPage;
    var visibleLinks = links.slice(startIndex, endIndex);

    var linksList = document.getElementById('linksList');
    linksList.innerHTML = '';

    visibleLinks.forEach(function (link) {
        var a = document.createElement('a');
        a.setAttribute('href', link.url);
        a.setAttribute('class', 'p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-indigo-500 hover:bg-slate-800 transition-all flex items-center justify-between group shadow-lg');

        var textSpan = document.createElement('span');
        textSpan.textContent = link.text;
        textSpan.className = 'font-medium group-hover:text-indigo-400 transition-colors';

        var icon = document.createElement('svg');
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />';
        icon.setAttribute('class', 'h-5 w-5 text-slate-500 group-hover:text-indigo-400 transform group-hover:translate-x-1 transition-all');
        icon.setAttribute('fill', 'none');
        icon.setAttribute('viewBox', '0 0 24 24');
        icon.setAttribute('stroke', 'currentColor');

        a.appendChild(textSpan);
        a.appendChild(icon);
        linksList.appendChild(a);
    });
}

function setupPagination() {
    var totalPages = Math.ceil(links.length / linksPerPage);
    var paginationLinks = document.getElementById('paginationLinks');
    paginationLinks.innerHTML = '';

    var maxPagesToShow = 5;
    var startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    var endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage < maxPagesToShow - 1) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    var buttonBaseClass = 'px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm hover:bg-slate-800 hover:border-indigo-500 transition-all cursor-pointer';
    var activeClass = 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700';

    // First button
    var firstLi = document.createElement('li');
    var firstLink = document.createElement('a');
    firstLink.className = buttonBaseClass;
    firstLink.textContent = 'First';
    firstLink.onclick = function () {
        currentPage = 1;
        displayLinks(currentPage);
        setupPagination();
    };
    firstLi.appendChild(firstLink);
    paginationLinks.appendChild(firstLi);

    // Previous button
    var previousLi = document.createElement('li');
    var previousLink = document.createElement('a');
    previousLink.className = buttonBaseClass;
    previousLink.textContent = 'Prev';
    previousLink.onclick = function () {
        if (currentPage > 1) {
            currentPage--;
            displayLinks(currentPage);
            setupPagination();
        }
    };
    previousLi.appendChild(previousLink);
    paginationLinks.appendChild(previousLi);

    // Ellipsis before
    if (startPage > 1) {
        var ellipsisBefore = document.createElement('li');
        var spanBefore = document.createElement('span');
        spanBefore.className = 'px-3 py-2 text-slate-500';
        spanBefore.textContent = '...';
        ellipsisBefore.appendChild(spanBefore);
        paginationLinks.appendChild(ellipsisBefore);
    }

    for (var i = startPage; i <= endPage; i++) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.className = buttonBaseClass;
        if (i === currentPage) {
            a.className += ' ' + activeClass;
        }
        a.textContent = i;
        a.onclick = function () {
            currentPage = parseInt(this.textContent);
            displayLinks(currentPage);
            setupPagination();
        };
        li.appendChild(a);
        paginationLinks.appendChild(li);
    }

    // Ellipsis after
    if (endPage < totalPages) {
        var ellipsisAfter = document.createElement('li');
        var spanAfter = document.createElement('span');
        spanAfter.className = 'px-3 py-2 text-slate-500';
        spanAfter.textContent = '...';
        ellipsisAfter.appendChild(spanAfter);
        paginationLinks.appendChild(ellipsisAfter);
    }

    // Next button
    var nextLi = document.createElement('li');
    var nextLink = document.createElement('a');
    nextLink.className = buttonBaseClass;
    nextLink.textContent = 'Next';
    nextLink.onclick = function () {
        if (currentPage < totalPages) {
            currentPage++;
            displayLinks(currentPage);
            setupPagination();
        }
    };
    nextLi.appendChild(nextLink);
    paginationLinks.appendChild(nextLi);

    // Last button
    var lastLi = document.createElement('li');
    var lastLink = document.createElement('a');
    lastLink.className = buttonBaseClass;
    lastLink.textContent = 'Last';
    lastLink.onclick = function () {
        currentPage = totalPages;
        displayLinks(currentPage);
        setupPagination();
    };
    lastLi.appendChild(lastLink);
    paginationLinks.appendChild(lastLi);
}

function searchFunction() {
    var input, filter, ul, li, a, i, txtValue;
    input = document.getElementById('searchInput');
    filter = input.value.toUpperCase();
    ul = document.getElementById('linksList');
    li = ul.getElementsByTagName('a');

    for (i = 0; i < li.length; i++) {
        a = li[i];
        txtValue = a.textContent || a.innerText;
        if (txtValue.toUpperCase().indexOf(filter) > -1) {
            li[i].style.display = '';
        } else {
            li[i].style.display = 'none';
        }
    }
}

displayLinks(currentPage);
setupPagination();

// Update current year
const yearSpan = document.getElementById('currentYear');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
