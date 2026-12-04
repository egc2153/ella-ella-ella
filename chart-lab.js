(function() {
  "use strict";

  const productField = "Product Name/s";
  const categoryField = "Product Category";
  const categoryOrder = ["Other", "Toys/ Entertainment", "Table", "Glassware", "Lighting", "Storage", "Chair"];
  const categoryColors = {
    Chair: "var(--chair-blue)",
    Storage: "var(--storage-red)",
    Lighting: "var(--lighting-yellow)",
    "Toys/ Entertainment": "var(--toy-green)",
    Other: "var(--other-black)",
    Table: "var(--table-brown)",
    Glassware: "var(--glass-white)"
  };
  const categoryLabels = {
    Chair: "CHAIRS",
    Storage: "STORAGE",
    Lighting: "LIGHTING",
    "Toys/ Entertainment": "TOYS/ ENTERTAINMENT",
    Other: "OTHER",
    Table: "TABLES",
    Glassware: "GLASSWARE"
  };
  const categoryIcons = {
    Chair: "Object%20Graphics/pngs/Cute%20Design%20Object%20Graphics-21.png",
    Storage: "Object%20Graphics/pngs/Cute%20Design%20Object%20Graphics-49.png",
    Lighting: "Object%20Graphics/pngs/Cute%20Design%20Object%20Graphics-79.png"
  };
  const categoryVariants = {
    Chair: "is-chair",
    Storage: "is-storage",
    Lighting: "is-lighting",
    "Toys/ Entertainment": "is-toys",
    Other: "is-other",
    Table: "is-table",
    Glassware: "is-glassware"
  };

  function clean(value) {
    return (value || "").trim();
  }

  function parsePrice(value) {
    const cleaned = clean(value).replace(/[$,]/g, "");
    if (!cleaned) return null;
    const price = Number(cleaned);
    return Number.isFinite(price) && price >= 0 ? price : null;
  }

  function parseYears(value) {
    const matches = String(value || "").match(/\b\d{4}\b/g) || [];
    return Array.from(new Set(matches.map(Number))).sort(function(a, b) {
      return a - b;
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function parseCsv(text) {
    const records = [];
    let record = [];
    let field = "";
    let inQuotes = false;

    for (let index = 0; index < text.length; index += 1) {
      const character = text[index];
      if (inQuotes) {
        if (character === '"' && text[index + 1] === '"') {
          field += '"';
          index += 1;
        } else if (character === '"') {
          inQuotes = false;
        } else {
          field += character;
        }
      } else if (character === '"' && field.length === 0) {
        inQuotes = true;
      } else if (character === ",") {
        record.push(field);
        field = "";
      } else if (character === "\n" || character === "\r") {
        if (character === "\r" && text[index + 1] === "\n") index += 1;
        record.push(field);
        records.push(record);
        record = [];
        field = "";
      } else {
        field += character;
      }
    }

    if (field.length || record.length) {
      record.push(field);
      records.push(record);
    }

    const headers = records.shift() || [];
    headers[0] = (headers[0] || "").replace(/^\uFEFF/, "");
    return records.map(function(values) {
      return headers.reduce(function(row, header, index) {
        row[header.trim()] = values[index] || "";
        return row;
      }, {});
    }).filter(function(row) {
      return clean(row[productField]);
    });
  }

  function renderCategoryChart(products) {
    const counts = new Map();
    products.forEach(function(row) {
      const category = clean(row[categoryField]) || "Unspecified";
      counts.set(category, (counts.get(category) || 0) + 1);
    });

    const categories = Array.from(counts, function(entry) {
      return { name: entry[0], count: entry[1] };
    }).sort(function(a, b) {
      const aOrder = categoryOrder.indexOf(a.name);
      const bOrder = categoryOrder.indexOf(b.name);
      const aRank = aOrder < 0 ? categoryOrder.length : aOrder;
      const bRank = bOrder < 0 ? categoryOrder.length : bOrder;
      return aRank - bRank || a.name.localeCompare(b.name);
    });
    document.querySelector("#category-chart").innerHTML = categories.map(function(item) {
      const color = categoryColors[item.name] || "var(--blue)";
      const percent = Math.round((item.count / products.length) * 100);
      const label = categoryLabels[item.name] || item.name.toUpperCase();
      const icon = categoryIcons[item.name];
      const variant = categoryVariants[item.name] || "is-other";
      const isPrimary = Boolean(icon);
      const ink = "#fff";
      const bandClass = isPrimary ? "is-primary" : "is-small";
      const content = isPrimary
        ? `<div class="category-band-content">
            <img class="category-band-image" src="${icon}" alt="">
            <div class="category-band-title"><strong>${escapeHtml(label)}</strong><span>${percent}%</span></div>
          </div>`
        : `<span class="category-band-label">${escapeHtml(label)}</span>`;
      return `<div class="category-band ${bandClass} ${variant}" style="--band-color:${color};--band-ink:${ink}" aria-hidden="true">${content}</div>`;
    }).join("");

    const summary = categories.map(function(item) {
      return `${item.name}: ${item.count}`;
    }).join(", ");
    document.querySelector("#category-chart").setAttribute(
      "aria-label",
      `Horizontal category bands showing product listings by category. ${products.length} total. ${summary}.`
    );
    document.querySelector("#category-note").textContent =
      `Band heights match the reference proportions; rounded shares use all ${products.length} product listings.`;
  }

  function renderYearChart(products) {
    const years = products.map(function(row) {
      const value = clean(row["Year Designed"]);
      return /^\d{4}$/.test(value) ? Number(value) : null;
    }).filter(function(year) {
      return year !== null;
    });
    const decades = new Map();
    years.forEach(function(year) {
      const decade = Math.floor(year / 10) * 10;
      decades.set(decade, (decades.get(decade) || 0) + 1);
    });

    const entries = Array.from(decades, function(entry) {
      return { decade: entry[0], count: entry[1] };
    }).sort(function(a, b) {
      return a.decade - b.decade;
    });
    const maximum = Math.max.apply(null, entries.map(function(item) {
      return item.count;
    }));

    document.querySelector("#year-chart").innerHTML = entries.map(function(item) {
      const height = (item.count / maximum) * 100;
      return `<div class="decade" aria-label="${item.decade}s: ${item.count} listings">
        <span class="decade-count">${item.count}</span>
        <span class="decade-track"><span class="decade-bar" style="--bar-height:${height}%"></span></span>
        <span class="decade-label">${item.decade}s</span>
      </div>`;
    }).join("");
    document.querySelector("#year-note").textContent =
      `${years.length} listings have a single, four-digit design year; blank or multi-year entries are left out.`;
  }

  function renderPriceChart(products) {
    const prices = products.map(function(row) {
      return parsePrice(row["Price ($)"]);
    }).filter(function(value) {
      return value !== null;
    });
    const ranges = [
      { label: "Under $500", minimum: 0, maximum: 499.99 },
      { label: "$500–999", minimum: 500, maximum: 999.99 },
      { label: "$1,000–2,499", minimum: 1000, maximum: 2499.99 },
      { label: "$2,500–4,999", minimum: 2500, maximum: 4999.99 },
      { label: "$5,000–9,999", minimum: 5000, maximum: 9999.99 },
      { label: "$10,000+", minimum: 10000, maximum: Infinity }
    ].map(function(range) {
      range.count = prices.filter(function(price) {
        return price >= range.minimum && price <= range.maximum;
      }).length;
      return range;
    });
    const maximum = Math.max.apply(null, ranges.map(function(item) {
      return item.count;
    }));

    document.querySelector("#price-chart").innerHTML = ranges.map(function(item) {
      const width = maximum ? (item.count / maximum) * 100 : 0;
      return `<li class="price-row">
        <span class="row-label">${item.label}</span>
        <span class="bar-track" aria-hidden="true"><span class="bar" style="--bar-width:${width}%"></span></span>
        <span class="row-value">${item.count}</span>
      </li>`;
    }).join("");

    const sortedPrices = prices.slice().sort(function(a, b) {
      return a - b;
    });
    const median = sortedPrices[Math.floor(sortedPrices.length / 2)];
    document.querySelector("#price-note").textContent =
      `${prices.length} listings have a price. Median listed price: ${new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(median)}.`;
  }

  function renderPriceDotPlot(products) {
    const listings = products.map(function(row) {
      return {
        name: clean(row[productField]),
        category: clean(row[categoryField]) || "Unspecified",
        price: parsePrice(row["Price ($)"])
      };
    }).filter(function(listing) {
      return listing.price !== null && listing.price > 0;
    });
    const rawMinimum = listings.length ? Math.min.apply(null, listings.map(function(listing) {
      return listing.price;
    })) : 1;
    const rawMaximum = listings.length ? Math.max.apply(null, listings.map(function(listing) {
      return listing.price;
    })) : 10;
    const domainMinimum = rawMinimum === rawMaximum ? rawMinimum / Math.sqrt(10) : rawMinimum;
    const domainMaximum = rawMinimum === rawMaximum ? rawMaximum * Math.sqrt(10) : rawMaximum;
    const logMinimum = Math.log(domainMinimum);
    const logRange = Math.log(domainMaximum) - logMinimum;
    const binTotal = 16;
    const bins = Array.from({ length: binTotal }, function() {
      return { listings: [] };
    });

    listings.forEach(function(listing) {
      const position = (Math.log(listing.price) - logMinimum) / logRange;
      const index = Math.min(binTotal - 1, Math.floor(position * binTotal));
      bins[index].listings.push(listing);
    });

    bins.forEach(function(bin) {
      bin.listings.sort(function(a, b) {
        return a.price - b.price || a.name.localeCompare(b.name);
      });
    });

    const largestBin = Math.max.apply(null, bins.map(function(bin) {
      return bin.listings.length;
    }));
    const axisMaximum = Math.max(10, Math.ceil(largestBin / 10) * 10);
    const ticks = [];
    for (let value = axisMaximum; value >= 0; value -= 10) {
      ticks.push(value);
    }

    const currency = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    });
    const axisTicks = [
      { value: domainMinimum, label: currency.format(domainMinimum), edge: "start" },
      { value: 100, label: "$100" },
      { value: 500, label: "$500" },
      { value: 2000, label: "$2k" },
      { value: domainMaximum, label: currency.format(domainMaximum), edge: "end" }
    ].filter(function(tick, index, ticks) {
      return tick.value >= domainMinimum &&
        tick.value <= domainMaximum &&
        ticks.findIndex(function(candidate) {
          return candidate.value === tick.value;
        }) === index;
    }).sort(function(a, b) {
      return a.value - b.value;
    });
    const xPosition = function(value) {
      return ((Math.log(value) - logMinimum) / logRange) * 100;
    };
    const tickMarkup = ticks.map(function(tick) {
      const position = ((axisMaximum - tick) / axisMaximum) * 100;
      return `<span class="dot-y-tick" style="--tick-position:${position}%">${tick}</span>`;
    }).join("");
    const gridlineMarkup = ticks.map(function(tick) {
      const position = ((axisMaximum - tick) / axisMaximum) * 100;
      return `<span class="dot-gridline" style="--tick-position:${position}%"></span>`;
    }).join("");
    const xGridlineMarkup = axisTicks.map(function(tick) {
      const edgeClass = tick.edge ? ` is-${tick.edge}` : "";
      return `<span class="dot-x-gridline${edgeClass}" style="--tick-position:${xPosition(tick.value)}%"></span>`;
    }).join("");
    const xTickMarkup = axisTicks.map(function(tick) {
      const edgeClass = tick.edge ? ` is-${tick.edge}` : "";
      return `<span class="dot-x-tick${edgeClass}" style="--tick-position:${xPosition(tick.value)}%">${escapeHtml(tick.label)}</span>`;
    }).join("");
    const binMarkup = bins.map(function(bin) {
      const count = bin.listings.length;
      const stackHeight = count ? count * 16 - 2 : 0;
      const dots = bin.listings.map(function(listing) {
        const color = categoryColors[listing.category] || "var(--blue)";
        const description = `${listing.name} / ${listing.category} / ${currency.format(listing.price)}`;
        return `<span class="price-dot" style="--dot-color:${color}" title="${escapeHtml(description)}"></span>`;
      }).join("");
      const countMarkup = count
        ? `<span class="dot-bin-count">${count}</span>`
        : "";
      return `<div class="dot-bin" style="--stack-height:${stackHeight}px">
        ${countMarkup}
        <div class="dot-stack">${dots}</div>
      </div>`;
    }).join("");
    const categories = Array.from(new Set(listings.map(function(listing) {
      return listing.category;
    })));
    const legendCategories = categoryOrder.slice().reverse().filter(function(category) {
      return categories.indexOf(category) >= 0;
    }).concat(categories.filter(function(category) {
      return categoryOrder.indexOf(category) < 0;
    }).sort());
    const legendMarkup = legendCategories.map(function(category) {
      const color = categoryColors[category] || "var(--blue)";
      const label = categoryLabels[category] || category;
      return `<span class="dot-legend-item">
        <i class="dot-legend-swatch" style="--dot-color:${color}"></i>
        ${escapeHtml(label)}
      </span>`;
    }).join("");

    const chart = document.querySelector("#price-dot-chart");
    chart.innerHTML = `
      <div class="dot-plot-headings" aria-hidden="true">
        <span>Listings per interval</span>
        <span>Price / USD · log scale</span>
      </div>
      <div class="dot-plot-frame" style="--plot-height:${axisMaximum * 16}px;--bin-total:${bins.length}">
        <div class="dot-y-axis" aria-hidden="true">${tickMarkup}</div>
        <div class="dot-plot-main">
          <div class="dot-plot-area" aria-hidden="true">
            ${gridlineMarkup}
            ${xGridlineMarkup}
            <div class="dot-bin-grid">${binMarkup}</div>
          </div>
          <div class="dot-x-axis" aria-hidden="true">${xTickMarkup}</div>
        </div>
      </div>
      <div class="dot-legend" aria-hidden="true">${legendMarkup}</div>`;
    chart.setAttribute(
      "aria-label",
      `Stacked dot histogram of ${listings.length} priced product listings in 16 equal-width logarithmic price intervals from ${currency.format(domainMinimum)} to ${currency.format(domainMaximum)}. Each dot is one listing, colored by product category. The vertical scale is listings per interval. Counts from left to right: ${bins.map(function(bin) {
        return bin.listings.length;
      }).join(", ")}.`
    );
    document.querySelector("#price-dot-note").textContent =
      `Each dot is one listing, colored by category. The logarithmic x-axis spaces equal price ratios evenly; dots stack within 16 intervals to show frequency.`;
  }

  function renderTimelineChart(products) {
    const listings = products.map(function(row, index) {
      const designYears = parseYears(row["Year Designed"]);
      return {
        index: index,
        name: clean(row[productField]),
        category: clean(row[categoryField]) || "Unspecified",
        designYears: designYears,
        designYear: designYears.length ? designYears[0] : null,
        acquisitionYears: parseYears(row["Date Acquired (into MoMA's Collection)"])
      };
    }).filter(function(listing) {
      return listing.designYear !== null;
    });
    if (!listings.length) {
      throw new Error("The CSV did not contain any product listings with a design year.");
    }

    listings.sort(function(a, b) {
      const aOrder = categoryOrder.indexOf(a.category);
      const bOrder = categoryOrder.indexOf(b.category);
      const aRank = aOrder < 0 ? categoryOrder.length : aOrder;
      const bRank = bOrder < 0 ? categoryOrder.length : bOrder;
      return aRank - bRank ||
        a.category.localeCompare(b.category) ||
        a.designYear - b.designYear ||
        a.name.localeCompare(b.name) ||
        a.index - b.index;
    });

    const years = listings.reduce(function(allYears, listing) {
      return allYears.concat([listing.designYear], listing.acquisitionYears);
    }, []);
    const firstTickYear = Math.floor(Math.min.apply(null, years) / 10) * 10;
    let lastTickYear = Math.ceil(Math.max.apply(null, years) / 10) * 10;
    if (lastTickYear === firstTickYear) lastTickYear += 10;

    const width = 1100;
    const plotLeft = 186;
    const plotRight = 1080;
    const plotTop = 42;
    const rowSpacing = 10;
    const groupSpacing = 18;
    let nextY = plotTop;
    const categories = Array.from(new Set(listings.map(function(listing) {
      return listing.category;
    })));
    const groups = categories.map(function(category) {
      const groupListings = listings.filter(function(listing) {
        return listing.category === category;
      });
      const startY = nextY;
      groupListings.forEach(function(listing) {
        listing.y = nextY;
        nextY += rowSpacing;
      });
      const group = {
        category: category,
        listings: groupListings,
        startY: startY
      };
      nextY += groupSpacing;
      return group;
    });

    const axisY = nextY - groupSpacing + 20;
    const height = axisY + 48;
    const xPosition = function(year) {
      return plotLeft + ((year - firstTickYear) / (lastTickYear - firstTickYear)) * (plotRight - plotLeft);
    };
    const axisMarkup = [];
    for (let year = firstTickYear; year <= lastTickYear; year += 10) {
      const x = xPosition(year);
      const anchor = year === firstTickYear ? "start" : year === lastTickYear ? "end" : "middle";
      axisMarkup.push(`<line class="timeline-gridline" x1="${x.toFixed(2)}" y1="${plotTop - 15}" x2="${x.toFixed(2)}" y2="${axisY}"></line>
        <text class="timeline-axis-label" x="${x.toFixed(2)}" y="${axisY + 22}" text-anchor="${anchor}">${year}</text>`);
    }
    axisMarkup.push(`<line class="timeline-axis" x1="${plotLeft}" y1="${axisY}" x2="${plotRight}" y2="${axisY}"></line>
      <text class="timeline-axis-title" x="${plotRight}" y="16" text-anchor="end">YEAR</text>`);

    const categoryMarkup = groups.map(function(group) {
      const label = categoryLabels[group.category] || group.category.toUpperCase();
      const labelY = group.startY + 1;
      return `<g class="timeline-category-label">
        <text x="8" y="${labelY.toFixed(2)}">${escapeHtml(label)}</text>
        <text class="timeline-category-count" x="8" y="${(labelY + 11).toFixed(2)}">${group.listings.length} listings</text>
      </g>`;
    }).join("");

    const productMarkup = listings.map(function(listing) {
      const color = categoryColors[listing.category] || "var(--blue)";
      const designX = xPosition(listing.designYear);
      const acquisitionLines = listing.acquisitionYears.map(function(year) {
        return `<line class="timeline-connector" x1="${designX.toFixed(2)}" y1="${listing.y.toFixed(2)}" x2="${xPosition(year).toFixed(2)}" y2="${listing.y.toFixed(2)}" stroke="${color}"></line>`;
      }).join("");
      const acquisitionDots = listing.acquisitionYears.map(function(year) {
        return `<circle class="timeline-acquisition-dot" cx="${xPosition(year).toFixed(2)}" cy="${listing.y.toFixed(2)}" r="4" stroke="${color}"></circle>`;
      }).join("");
      const acquisitionDescription = listing.acquisitionYears.length
        ? `acquisition years ${listing.acquisitionYears.join(", ")}`
        : "acquisition year not listed";
      const accessibleLabel = `${listing.name}. ${listing.category}. Designed ${listing.designYear}; ${acquisitionDescription}.`;
      return `<g class="timeline-product-row" tabindex="0" role="img" aria-label="${escapeHtml(accessibleLabel)}">
        <title>${escapeHtml(accessibleLabel)}</title>
        ${acquisitionLines}
        ${acquisitionDots}
        <circle class="timeline-design-dot" cx="${designX.toFixed(2)}" cy="${listing.y.toFixed(2)}" r="3.2" fill="${color}"></circle>
      </g>`;
    }).join("");

    const timeline = document.querySelector("#timeline-chart");
    timeline.innerHTML = `<svg class="timeline-svg" viewBox="0 0 ${width} ${height}" role="group" aria-label="Connected dot plot of design and acquisition years for ${listings.length} named product listings">
      <title>Design year connected to every recorded acquisition year</title>
      <desc>Each row represents one product listing. Filled dots show the earliest design year; outlined dots show acquisition years. Dots and connecting lines are colored by product category.</desc>
      ${axisMarkup.join("")}
      ${categoryMarkup}
      ${productMarkup}
    </svg>`;

    const legendCategories = categoryOrder.slice().reverse().filter(function(category) {
      return categories.indexOf(category) >= 0;
    }).concat(categories.filter(function(category) {
      return categoryOrder.indexOf(category) < 0;
    }).sort());
    document.querySelector("#timeline-category-key").innerHTML = legendCategories.map(function(category) {
      const color = categoryColors[category] || "var(--blue)";
      const label = categoryLabels[category] || category;
      return `<span class="timeline-category-item">
        <i class="timeline-category-swatch" style="--timeline-color:${color}" aria-hidden="true"></i>
        ${escapeHtml(label)}
      </span>`;
    }).join("");

    const acquisitionPointCount = listings.reduce(function(total, listing) {
      return total + listing.acquisitionYears.length;
    }, 0);
    const listingsWithAcquisitions = listings.filter(function(listing) {
      return listing.acquisitionYears.length > 0;
    });
    const multiAcquisitionListings = listingsWithAcquisitions.filter(function(listing) {
      return listing.acquisitionYears.length > 1;
    }).length;
    const designOnlyListings = listings.length - listingsWithAcquisitions.length;
    const multiDesignListings = listings.filter(function(listing) {
      return listing.designYears.length > 1;
    }).length;
    const acquisitionBeforeDesignListings = listings.filter(function(listing) {
      return listing.acquisitionYears.some(function(year) {
        return year < listing.designYear;
      });
    }).length;
    const noDesignYear = products.length - listings.length;
    const missingDesignNote = noDesignYear
      ? ` ${noDesignYear} listings without a design year are not plotted.`
      : "";
    document.querySelector("#timeline-note").textContent =
      `${listings.length} of ${products.length} named listings have a design year. Earliest design year is used when multiple are listed (${multiDesignListings} listings). ${acquisitionPointCount} acquisition-year points are shown across ${listingsWithAcquisitions.length} listings; ${multiAcquisitionListings} have multiple acquisition years. ${designOnlyListings} listings have no acquisition year and appear as unpaired design dots.${missingDesignNote}` +
      (acquisitionBeforeDesignListings
        ? ` ${acquisitionBeforeDesignListings} listings have at least one acquisition year before the design year; source values are plotted as recorded.`
        : "");
  }

  function showError(error) {
    const message = document.querySelector("#load-error");
    message.textContent = "The CSV could not be loaded. Open this page through a local web server and check that MoMA Design Objects.csv is beside chart-lab.html.";
    message.hidden = false;
    document.querySelector("#dataset-summary").textContent = "Dataset unavailable";
    console.error("Could not load MoMA Design Objects.csv:", error);
  }

  fetch("MoMA Design Objects.csv")
    .then(function(response) {
      if (!response.ok) throw new Error(`CSV request failed with status ${response.status}.`);
      return response.text();
    })
    .then(parseCsv)
    .then(function(products) {
      if (!products.length) throw new Error("The CSV did not contain any product listings.");
      renderCategoryChart(products);
      renderYearChart(products);
      renderPriceChart(products);
      renderPriceDotPlot(products);
      renderTimelineChart(products);
      document.querySelector("#dataset-summary").textContent =
        `${products.length} product listings / source: MoMA Design Objects.csv`;
    })
    .catch(showError);
})();
