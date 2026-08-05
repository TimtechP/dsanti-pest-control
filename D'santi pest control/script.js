const bookingForm = document.querySelector('#bookingForm');
const mapFrame = document.querySelector('#mapFrame');
const mapStatus = document.querySelector('#mapStatus');
const submitNote = document.querySelector('#submitNote');
const mapSearchForm = document.querySelector('#mapSearchForm');
const mapQuery = document.querySelector('#mapQuery');

if (bookingForm && submitNote && mapStatus) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const service = String(formData.get('service') || 'Pest Control');
    const name = String(formData.get('name') || '').trim();

    mapStatus.textContent = `${service} request is queued for ${name || 'your customer'} in Ghana.`;
    submitNote.hidden = false;
    bookingForm.reset();
  });
}

if (mapSearchForm && mapQuery && mapFrame && mapStatus) {
  mapSearchForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const query = String(mapQuery.value || '').trim();
    const finalQuery = query ? `${query}, Ghana` : 'Accra, Ghana';
    const encodedQuery = encodeURIComponent(finalQuery);

    mapFrame.src = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
    mapStatus.textContent = `Your address portal is set to ${finalQuery}.`;
  });
}
