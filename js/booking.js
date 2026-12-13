/**
 * Maison Ámbar — Sistema Interactivo de Reserva de Mesa y Ficha de Cata
 */
(() => {
  'use strict';

  const app = (window.MaisonAmbar = window.MaisonAmbar || {});

  app.initModalsAndBooking = function initModalsAndBooking() {
    const { STORAGE_KEY, TIME_SLOTS, DISH_CATALOG } = app;

    const reservationModal = document.getElementById('reservation-modal');
    const dishModal = document.getElementById('dish-modal');
    const form = document.getElementById('reservation-form');
    const successView = document.getElementById('reservation-success');

    const dateInput = document.getElementById('booking-date');
    const guestsInput = document.getElementById('booking-guests');
    const guestsOutput = document.getElementById('guests-output');
    const minusBtn = document.getElementById('guests-minus');
    const plusBtn = document.getElementById('guests-plus');
    const slotsContainer = document.getElementById('time-slots');
    const timeInput = document.getElementById('booking-time');
    const pastrySelect = document.getElementById('booking-pastry');
    const customPastryGroup = document.getElementById('custom-pastry-group');
    const customPastryInput = document.getElementById('booking-custom-pastry');
    const nameInput = document.getElementById('booking-name');
    const phoneInput = document.getElementById('booking-phone');
    const emailInput = document.getElementById('booking-email');
    const notesInput = document.getElementById('booking-notes');
    const submitBtn = document.getElementById('booking-submit-btn');
    const submitLabel = document.getElementById('booking-submit-label');

    const activePill = document.getElementById('active-booking-pill');
    const activeCodeSpan = document.getElementById('active-booking-code');
    const cancelBookingBtn = document.getElementById('cancel-booking-btn');
    const downloadIcsBtn = document.getElementById('download-ics-btn');

    let lastFocusedElement = null;
    let currentBooking = null;

    if (!reservationModal || !form) return;

    const toISODate = (dateObj) => {
      const y = dateObj.getFullYear();
      const m = String(dateObj.getMonth() + 1).padStart(2, '0');
      const d = String(dateObj.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    };

    const getNextOpenDate = () => {
      const d = new Date();
      if (d.getHours() >= 19) d.setDate(d.getDate() + 1);
      if (d.getDay() === 0) d.setDate(d.getDate() + 1);
      return d;
    };

    const formatHumanDate = (isoStr) => {
      if (!isoStr) return '';
      const [y, m, d] = isoStr.split('-').map(Number);
      const dateObj = new Date(y, m - 1, d);
      return new Intl.DateTimeFormat('es-ES', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(dateObj);
    };

    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 60);
    dateInput.min = toISODate(today);
    dateInput.max = toISODate(maxDate);
    dateInput.value = toISODate(getNextOpenDate());

    const setFieldError = (inputEl, errorId, message) => {
      const errorEl = document.getElementById(errorId);
      if (inputEl) {
        if (message) {
          inputEl.setAttribute('aria-invalid', 'true');
        } else {
          inputEl.removeAttribute('aria-invalid');
        }
      }
      if (errorEl) {
        errorEl.textContent = message || '';
        errorEl.hidden = !message;
      }
    };

    const renderTimeSlots = () => {
      const dateVal = dateInput.value;
      const guests = Number(guestsInput.value) || 2;
      slotsContainer.innerHTML = '';

      if (!dateVal) return;

      const [y, m, d] = dateVal.split('-').map(Number);
      const chosenDate = new Date(y, m - 1, d);
      const isSunday = chosenDate.getDay() === 0;

      if (isSunday) {
        setFieldError(
          dateInput,
          'date-error',
          'Los domingos no realizamos entregas. Por favor elige de lunes a sábado.'
        );
        timeInput.value = '';
        TIME_SLOTS.forEach((slot) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'slot-btn';
          btn.disabled = true;
          btn.innerHTML = `<span class="slot-btn__time">${slot}</span><span class="slot-btn__note">Cerrado</span>`;
          slotsContainer.appendChild(btn);
        });
        return;
      }

      setFieldError(dateInput, 'date-error', '');

      const seed = d * 7 + m * 13 + guests * 3;
      let selectedStillValid = false;
      let firstAvailableSlot = '';

      TIME_SLOTS.forEach((slot, idx) => {
        const hash = (seed + idx * 5) % 9;
        const isFull = (guests >= 6 && idx === 4) || hash === 0;
        const isScarcity = !isFull && (hash === 1 || hash === 2);

        if (!isFull && !firstAvailableSlot) {
          firstAvailableSlot = slot;
        }
        if (!isFull && timeInput.value === slot) {
          selectedStillValid = true;
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-btn';
        btn.setAttribute('role', 'radio');
        btn.dataset.slot = slot;
        btn.disabled = isFull;

        const noteText = isFull ? 'Completo' : isScarcity ? 'Últimas 2' : 'Disponible';
        btn.innerHTML = `<span class="slot-btn__time">${slot}</span><span class="slot-btn__note">${noteText}</span>`;

        btn.addEventListener('click', () => {
          timeInput.value = slot;
          setFieldError(null, 'time-error', '');
          slotsContainer.querySelectorAll('.slot-btn').forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-selected', active);
            b.setAttribute('aria-checked', String(active));
          });
        });

        slotsContainer.appendChild(btn);
      });

      const targetSlot = selectedStillValid ? timeInput.value : firstAvailableSlot;
      timeInput.value = targetSlot;

      slotsContainer.querySelectorAll('.slot-btn').forEach((b) => {
        const active = !b.disabled && b.dataset.slot === targetSlot;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-checked', String(active));
      });
    };

    const updateGuests = (nextCount) => {
      const clamped = Math.min(20, Math.max(1, nextCount));
      guestsInput.value = String(clamped);
      guestsOutput.textContent = clamped === 1 ? '1 unidad' : `${clamped} unidades`;
      minusBtn.disabled = clamped <= 1;
      plusBtn.disabled = clamped >= 20;
      renderTimeSlots();
    };

    minusBtn.addEventListener('click', () => updateGuests(Number(guestsInput.value) - 1));
    plusBtn.addEventListener('click', () => updateGuests(Number(guestsInput.value) + 1));
    dateInput.addEventListener('change', renderTimeSlots);

    updateGuests(1);

    nameInput.addEventListener('input', () => setFieldError(nameInput, 'name-error', ''));
    phoneInput.addEventListener('input', () => setFieldError(phoneInput, 'phone-error', ''));

    const syncCustomPastry = () => {
      if (!pastrySelect || !customPastryGroup) return;
      const isCustom = pastrySelect.value === '__otro__';
      customPastryGroup.hidden = !isCustom;
      if (isCustom && customPastryInput) {
        customPastryInput.focus();
      } else if (customPastryInput) {
        setFieldError(customPastryInput, 'custom-pastry-error', '');
      }
    };

    if (pastrySelect) {
      pastrySelect.addEventListener('change', syncCustomPastry);
    }
    if (customPastryInput) {
      customPastryInput.addEventListener('input', () => setFieldError(customPastryInput, 'custom-pastry-error', ''));
    }
    if (emailInput) {
      emailInput.addEventListener('input', () => setFieldError(emailInput, 'email-error', ''));
    }

    const PAYMENT_LABELS = {
      pago_movil: 'Pago Móvil (Bs. BCV)',
      binance: 'Binance Pay / USDT',
      divisas: 'Efectivo en Divisas ($)',
      transferencia: 'Transferencia Bancaria'
    };

    let lastOrderText = '';

    const populateSuccessView = (booking) => {
      document.getElementById('summary-guest-name').textContent = booking.name.split(' ')[0];
      document.getElementById('summary-code').textContent = booking.code;
      document.getElementById('summary-datetime').textContent = `${formatHumanDate(booking.date)} · ${booking.time}`;

      const payLabel = PAYMENT_LABELS[booking.experience] || 'Pago Móvil (Bs. BCV)';
      const qtyLabel = booking.guests === 1 ? '1 unidad' : `${booking.guests} unidades`;
      const pastryLabel = booking.pastry || 'Torta personalizada';
      document.getElementById('summary-experience').textContent = `${payLabel} · ${qtyLabel}`;
      document.getElementById('summary-pastry').textContent = pastryLabel;
      document.getElementById('summary-contact').textContent = booking.phone;

      const lines = [
        `Hola, quiero confirmar mi pedido (${booking.code}):`,
        `- Postre/Torta: ${pastryLabel}`,
        `- Cantidad: ${qtyLabel}`,
        `- Fecha y hora: ${formatHumanDate(booking.date)} a las ${booking.time}`,
        `- Método de pago: ${payLabel}`,
        `- Nombre: ${booking.name}`,
        `- Teléfono: ${booking.phone}`
      ];
      if (booking.notes) lines.push(`- Detalles: ${booking.notes}`);
      lastOrderText = lines.join('\n');

      const waBtn = document.getElementById('send-whatsapp-order-btn');
      if (waBtn) {
        const phone = String(app.WHATSAPP_CONFIG?.phone || '584125897720').replace(/\D/g, '');
        waBtn.href = `https://wa.me/${phone}?text=${encodeURIComponent(lastOrderText)}`;
      }

      const gmailBtn = document.getElementById('send-gmail-order-btn');
      if (gmailBtn) {
        const subject = `Pedido ${booking.code} — ${pastryLabel}`;
        gmailBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=maidrenny@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastOrderText)}`;
      }

      form.hidden = true;
      successView.hidden = false;

      if (activePill && activeCodeSpan) {
        activeCodeSpan.textContent = `Pedido ${booking.code}`;
        activePill.hidden = false;
      }
    };

    document.querySelectorAll('[data-copy-order]').forEach((link) => {
      link.addEventListener('click', () => {
        if (!lastOrderText) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastOrderText).catch(() => {});
        }
        const hint = document.getElementById('send-channels-hint');
        if (hint) {
          hint.textContent = '¡Resumen copiado! Solo pégalo en el chat para enviarnos tu pedido.';
        }
      });
    });

    try {
      const savedRaw = localStorage.getItem(STORAGE_KEY);
      if (savedRaw) {
        currentBooking = JSON.parse(savedRaw);
        if (currentBooking && currentBooking.code && activePill && activeCodeSpan) {
          activeCodeSpan.textContent = `Reserva ${currentBooking.code}`;
          activePill.hidden = false;
        }
      }
    } catch {
      currentBooking = null;
    }

    const openReservationModal = ({ presetExperience = '', presetPastry = '', showSaved = false } = {}) => {
      lastFocusedElement = document.activeElement;

      if (showSaved && currentBooking) {
        populateSuccessView(currentBooking);
      } else {
        successView.hidden = true;
        form.hidden = false;

        if (presetExperience) {
          const targetRadio = form.querySelector(`input[name="experience"][value="${presetExperience}"]`);
          if (targetRadio) {
            targetRadio.checked = true;
            if (presetExperience === 'trilogia' && Number(guestsInput.value) < 2) {
              updateGuests(2);
            }
          }
        }

        if (presetPastry && pastrySelect) {
          pastrySelect.value = presetPastry;
          syncCustomPastry();
        }
      }

      if (!reservationModal.open) {
        reservationModal.showModal();
      }
    };

    const closeModalCleanly = (dialogEl) => {
      if (dialogEl && dialogEl.open) {
        dialogEl.close();
      }
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    };

    document.querySelectorAll('[data-open-reservation]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mobileDrawer = document.getElementById('mobile-drawer');
        const navToggle = document.getElementById('nav-toggle');
        if (mobileDrawer && !mobileDrawer.hidden && navToggle) {
          mobileDrawer.hidden = true;
          navToggle.setAttribute('aria-expanded', 'false');
          document.getElementById('site-header')?.classList.remove('is-menu-open');
        }
        openReservationModal({ presetExperience: btn.dataset.presetExperience || '' });
      });
    });

    document.querySelectorAll('[data-reserve-dish]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openReservationModal({ presetPastry: btn.dataset.reserveDish || '' });
      });
    });

    if (activePill) {
      activePill.addEventListener('click', () => {
        openReservationModal({ showSaved: true });
      });
    }

    reservationModal.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModalCleanly(reservationModal));
    });

    [reservationModal, dishModal].filter(Boolean).forEach((dlg) => {
      dlg.addEventListener('click', (event) => {
        if (event.target === dlg) {
          closeModalCleanly(dlg);
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;

      const dateVal = dateInput.value;
      if (!dateVal) {
        setFieldError(dateInput, 'date-error', 'Selecciona una fecha para tu visita.');
        firstInvalid = firstInvalid || dateInput;
      } else {
        const [y, m, d] = dateVal.split('-').map(Number);
        const chosen = new Date(y, m - 1, d);
        const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        if (chosen < todayMidnight) {
          setFieldError(dateInput, 'date-error', 'La fecha no puede estar en el pasado.');
          firstInvalid = firstInvalid || dateInput;
        } else if (chosen.getDay() === 0) {
          setFieldError(
            dateInput,
            'date-error',
            'Los domingos no realizamos entregas. Por favor elige de lunes a sábado.'
          );
          firstInvalid = firstInvalid || dateInput;
        } else {
          setFieldError(dateInput, 'date-error', '');
        }
      }

      if (!timeInput.value) {
        setFieldError(null, 'time-error', 'Elige un horario de entrega disponible.');
        firstInvalid = firstInvalid || slotsContainer.querySelector('button:not(:disabled)') || dateInput;
      } else {
        setFieldError(null, 'time-error', '');
      }

      let chosenPastry = pastrySelect.value;
      if (chosenPastry === '__otro__') {
        const customVal = customPastryInput ? customPastryInput.value.trim() : '';
        if (customVal.length < 3) {
          setFieldError(customPastryInput, 'custom-pastry-error', 'Cuéntanos qué postre o torta te gustaría pedir.');
          firstInvalid = firstInvalid || customPastryInput;
        } else {
          setFieldError(customPastryInput, 'custom-pastry-error', '');
          chosenPastry = customVal;
        }
      }

      const cleanName = nameInput.value.trim();
      if (cleanName.length < 2) {
        setFieldError(nameInput, 'name-error', 'Introduce tu nombre y apellido (mínimo 2 caracteres).');
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, 'name-error', '');
      }

      const cleanPhone = phoneInput.value.trim();
      const digitsCount = cleanPhone.replace(/\D/g, '').length;
      if (digitsCount < 7 || digitsCount > 15) {
        setFieldError(phoneInput, 'phone-error', 'Introduce un teléfono válido (ej. +58 412 123 4567).');
        firstInvalid = firstInvalid || phoneInput;
      } else {
        setFieldError(phoneInput, 'phone-error', '');
      }

      const cleanEmail = emailInput ? emailInput.value.trim() : '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (emailInput && cleanEmail && !emailRegex.test(cleanEmail)) {
        setFieldError(emailInput, 'email-error', 'Introduce un correo válido o déjalo vacío.');
        firstInvalid = firstInvalid || emailInput;
      } else if (emailInput) {
        setFieldError(emailInput, 'email-error', '');
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      submitLabel.textContent = 'Preparando tu pedido…';

      const selectedExp =
        form.querySelector('input[name="experience"]:checked')?.value || 'pago_movil';

      window.setTimeout(() => {
        const randomCode = `TFM-${Math.floor(1000 + Math.random() * 9000)}`;
        currentBooking = {
          code: randomCode,
          experience: selectedExp,
          date: dateVal,
          time: timeInput.value,
          guests: Number(guestsInput.value),
          pastry: chosenPastry,
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          notes: notesInput.value.trim()
        };

        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(currentBooking));
        } catch {
          // Modo privado sin persistencia
        }

        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        submitLabel.textContent = 'Confirmar pedido';

        populateSuccessView(currentBooking);
      }, 280);
    });

    if (cancelBookingBtn) {
      cancelBookingBtn.addEventListener('click', () => {
        successView.hidden = true;
        form.hidden = false;
        dateInput.focus();
      });
    }

    if (downloadIcsBtn) {
      downloadIcsBtn.addEventListener('click', () => {
        if (!currentBooking) return;
        const [y, m, d] = currentBooking.date.split('-');
        const [hh, mm] = currentBooking.time.split(':');
        const startDate = new Date(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm));
        const endDate = new Date(startDate.getTime() + 75 * 60 * 1000);

        const toICSStamp = (dt) =>
          dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

        const icsLines = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Tu Felicidad en Cada Mordida//Salon de Degustacion//ES',
          'BEGIN:VEVENT',
          `UID:${currentBooking.code}@tufelicidadencadamordida.com`,
          `DTSTAMP:${toICSStamp(new Date())}`,
          `DTSTART:${toICSStamp(startDate)}`,
          `DTEND:${toICSStamp(endDate)}`,
          `SUMMARY:Mesa en Tu Felicidad en Cada Mordida (${currentBooking.code})`,
          `LOCATION:Calle de Fernando VI 18\\, 28004 Madrid`,
          `DESCRIPTION:Reserva para ${currentBooking.guests} personas. Pieza apartada: ${
            currentBooking.pastry || 'Elección en salón'
          }.`,
          'END:VEVENT',
          'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `reserva-${currentBooking.code.toLowerCase()}.ics`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
      });
    }

    // Modal de Ficha de Cata
    if (dishModal && DISH_CATALOG) {
      const dishImg = document.getElementById('dish-modal-img');
      const dishKicker = document.getElementById('dish-modal-kicker');
      const dishTitle = document.getElementById('dish-modal-title');
      const dishPrice = document.getElementById('dish-modal-price');
      const dishDesc = document.getElementById('dish-modal-desc');
      const dishTemp = document.getElementById('dish-modal-temp');
      const dishPairing = document.getElementById('dish-modal-pairing');
      const dishAllergens = document.getElementById('dish-modal-allergens');
      const dishReserveBtn = document.getElementById('dish-modal-reserve-btn');
      let inspectedDishTitle = '';

      document.querySelectorAll('[data-inspect-dish]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.inspectDish;
          const item = DISH_CATALOG[id];
          if (!item) return;

          lastFocusedElement = document.activeElement;
          inspectedDishTitle = item.title;

          dishImg.src = item.img;
          dishImg.alt = item.alt;
          dishImg.style.objectPosition = item.focal || '50% 50%';
          dishKicker.textContent = item.kicker;
          dishTitle.textContent = item.title;
          dishPrice.textContent = item.price;
          dishDesc.textContent = item.desc;
          dishTemp.textContent = item.temp;
          dishPairing.textContent = item.pairing;
          dishAllergens.textContent = item.allergens;

          dishModal.showModal();
        });
      });

      dishModal.querySelectorAll('[data-close-dish-modal]').forEach((btn) => {
        btn.addEventListener('click', () => closeModalCleanly(dishModal));
      });

      if (dishReserveBtn) {
        dishReserveBtn.addEventListener('click', () => {
          dishModal.close();
          openReservationModal({ presetPastry: inspectedDishTitle });
        });
      }
    }
  };
})();
