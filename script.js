(function() {
  const productField = "Product Name/s";
  const categoryField = "Product Category";
  const priceCategoryColors = {
    Chair: "#438ac1",
    Storage: "#d3322a",
    Lighting: "#d9b737",
    "Toys/ Entertainment": "#39ad82",
    Other: "#353535",
    Table: "#987260",
    Glassware: "#aeb1b0"
  };
  const timelineCategoryOrder = ["Other", "Toys/ Entertainment", "Table", "Glassware", "Lighting", "Storage", "Chair"];
  const timelineCategoryLabels = {
    Chair: "CHAIRS",
    Storage: "STORAGE",
    Lighting: "LIGHTING",
    "Toys/ Entertainment": "TOYS / ENTERTAINMENT",
    Other: "OTHER",
    Table: "TABLES",
    Glassware: "GLASSWARE"
  };
  const priceCategoryIcons = [
    { category: "Lighting", file: "Cute%20Design%20Object%20Graphics-79.png", simpleFile: "lighting%20category%20-%20yellow.png" },
    { category: "Storage", file: "Cute%20Design%20Object%20Graphics-49.png", simpleFile: "storage%20category%20-%20red.png" },
    { category: "Chair", file: "Cute%20Design%20Object%20Graphics-21.png", simpleFile: "chairs%20category%20-%20blue.png" },
    { category: "Glassware", file: "Cute%20Design%20Object%20Graphics-02.png", simpleFile: "glassware%20category%20-%20grey.png" },
    { category: "Toys/ Entertainment", file: "Cute%20Design%20Object%20Graphics-86.png", simpleFile: "toys%20entertainment%20category%20-%20green.png" },
    { category: "Table", file: "Cute%20Design%20Object%20Graphics-46.png", simpleFile: "tables%20category%20-%20brown.png" },
    { category: "Other", file: "Cute%20Design%20Object%20Graphics-102.png", simpleFile: "other%20category%20-%20black.png" }
  ];
  const objectIconFiles = [
    "chairs - artek aalto armchair 41 paimio - black.png",
    "chairs - artek aalto armchair 41 paimio - white.png",
    "chairs - artek aalto stacking stool - black birch.png",
    "chairs - artek aalto stacking stool - black black.png",
    "chairs - artek aalto stacking stool - black.png",
    "chairs - artek aalto stacking stool - green.png",
    "chairs - artek aalto stacking stool - honey.png",
    "chairs - artek aalto stacking stool - orange.png",
    "chairs - artek aalto stacking stool - white birch.png",
    "chairs - artek aalto stacking stool - white white.png",
    "chairs - artek aalto stacking stool - white.png",
    "chairs - artek aalto stacking stool - yellow.png",
    "chairs - artek aalto tea trolley 901 - white birch.png",
    "chairs - artek aalto tea trolley 901 - white black birch.png",
    "chairs - eames lounge chair and ottomon - ebony black and white checker fabric.png",
    "chairs - eames lounge chair and ottomon - oak black and white checker fabric.png",
    "chairs - eames lounge chair and ottomon - oak ledge caramel leather.png",
    "chairs - eames lounge chair and ottomon - oak obsidian black leather.png",
    "chairs - eames lounge chair and ottomon - oak timbre cream leather.png",
    "chairs - eames lounge chair and ottomon - walnut black and white checker fabric.png",
    "chairs - eames lounge chair and ottomon - walnut ivory bamboo leather.png",
    "chairs - eames lounge chair and ottomon - walnut ledge caramel leather.png",
    "chairs - eames lounge chair and ottomon - walnut obsidian black leather.png",
    "chairs - eames lounge chair and ottomon - walnut timbre cream leather (2).png",
    "chairs - eames molded plywood dining chair dcw.png",
    "chairs - molded plywood lounge chair - ebony.png",
    "chairs - molded plywood lounge chair - ochre.png",
    "chairs - molded plywood lounge chair - palisander.png",
    "chairs - molded plywood lounge chair - red stain.png",
    "chairs - molded plywood lounge chair - walnut.png",
    "chairs - molded plywood lounge chair - white ash.png",
    "chairs category - Verner Panton Stacking Chair - Bordeaux.png",
    "chairs category - Verner Panton Stacking Chair - Classic Red.png",
    "chairs category - Verner Panton Stacking Chair - Deep Black.png",
    "chairs category - Verner Panton Stacking Chair - Glacier Blue.png",
    "chairs category - Verner Panton Stacking Chair - Pale Rose.png",
    "chairs category - Verner Panton Stacking Chair - Soft Mint.png",
    "chairs category - Verner Panton Stacking Chair - White.png",
    "chairs category - butterfly stool - birch.png",
    "chairs category - butterfly stool - rosewood.png",
    "chairs category - eero saarinen womb lounge chair and ottomon by knoll - neutral.png",
    "chairs category - eero saarinen womb lounge chair and ottomon by knoll - red.png",
    "chairs category - mies van der rohe barcelona chair.png",
    "chairs category - mies van der rohe barcelona stool.png",
    "chairs category - series 7 chair (set of two) - black.png",
    "chairs category - series 7 chair (set of two) - oak.png",
    "chairs category - series 7 chair (set of two) - walnut.png",
    "chairs category - series 7 chair (set of two) - white.png",
    "glassware - alvar aalto glass vase - 3.7h.png",
    "glassware - alvar aalto glass vase - 4.7h.png",
    "glassware - alvar aalto glass vase - 6.3h.png",
    "glassware - alvar aalto glass vase - 9.8h.png",
    "lighting - Lucellino LED Table Lamp.png",
    "lighting - arco floor lamp.png",
    "lighting - bauhaus  table lamp.png",
    "lighting category - classic tizio task lamp.png",
    "lighting category - flos snoopy table lamp - black.png",
    "lighting category - flos snoopy table lamp - blue.png",
    "lighting category - flos snoopy table lamp - green.png",
    "lighting category - flos snoopy table lamp - orange.png",
    "lighting category - my new flame portable LED lamp - black.png",
    "lighting category - my new flame portable LED lamp - red.png",
    "lighting category - my new flame portable LED lamp - white.png",
    "lighting category - nesso mini table lamp - blue klein.png",
    "lighting category - nesso mini table lamp - green.png",
    "lighting category - nesso mini table lamp - orange.png",
    "lighting category - nesso mini table lamp - yellow.png",
    "lighting category - nesso table lamp - orange.png",
    "lighting category - nesso table lamp - white.png",
    "lighting category - ph artichoke pendant lamp - brass.png",
    "lighting category - ph artichoke pendant lamp - brush stainless steel.png",
    "lighting category - ph artichoke pendant lamp - cooper lacquer.png",
    "lighting category - ph artichoke pendant lamp - white.png",
    "other category - enzo mari timor perpetual calendar.png",
    "storage - Kartell Componibili 2 Tier Storage - black.png",
    "storage - Kartell Componibili 2 Tier Storage - burgundy.png",
    "storage - Kartell Componibili 2 Tier Storage - mauve.png",
    "storage - Kartell Componibili 2 Tier Storage - orange.png",
    "storage - Kartell Componibili 2 Tier Storage - red.png",
    "storage - Kartell Componibili 2 Tier Storage - sky blue.png",
    "storage - Kartell Componibili 2 Tier Storage - taupe.png",
    "storage - Kartell Componibili 2 Tier Storage - white.png",
    "storage - Kartell Componibili 3 Tier Storage - black.png",
    "storage - Kartell Componibili 3 Tier Storage - burdundy.png",
    "storage - Kartell Componibili 3 Tier Storage - mauve.png",
    "storage - Kartell Componibili 3 Tier Storage - orange.png",
    "storage - Kartell Componibili 3 Tier Storage - red.png",
    "storage - Kartell Componibili 3 Tier Storage - sky blue.png",
    "storage - Kartell Componibili 3 Tier Storage - taupe.png",
    "storage - Kartell Componibili 3 Tier Storage - white.png",
    "storage - Kartell Componibili 4 Tier Storage - black.png",
    "storage - Kartell Componibili 4 Tier Storage - red.png",
    "storage - Kartell Componibili 4 Tier Storage - white.png",
    "storage - Kartell Componibili Class Big 2 Tier Storage - burgundy.png",
    "storage - Kartell Componibili Class Big 2 Tier Storage - forest green.png",
    "storage - Kartell Componibili Class Big 2 Tier Storage - orange.png",
    "storage - Kartell Componibili Class Big 2 Tier Storage - petrol.png",
    "storage - Kartell Componibili Class Big 2 Tier Storage - taupe.png",
    "storage - Kartell Componibili Class Big 2 Tier Storage - white.png",
    "storage - eames storage unit esu.png",
    "tables category - noguchi coffee table - black.png",
    "tables category - noguchi coffee table - transparent walnut.png",
    "toys entertainment category - hoberman rainbow sphere toy.png",
    "toys entertainment category - yoshimoto cube no. 1 desktop puzzle.png"
  ];
  const scenes = Array.from(document.querySelectorAll(".spread-state"));
  const progressDots = Array.from(document.querySelectorAll(".progress-dot"));
  let products = [];
  let activeScene = 0;
  let isTurning = false;
  let lastWheelTime = -Infinity;
  let touchStart = null;
  let contextStage = 0;
  let categoryProfileStage = 0;
  let categoryProfileSummary = null;
  let priceListings = [];
  let priceSpotlights = {};
  let priceStage = 0;
  let priceCycleComplete = false;
  let designExtremes = [];
  let timelineExtremesRevealed = false;
  let timelineAcquisitionRevealed = false;
  let timelineAcquisitionSummary = null;
  let hoveredPriceIndex = null;
  let focusedPriceIndex = null;
  let pinnedPriceIndex = null;
  let catalogAnimationTimers = [];
  let hoveredCatalogIndex = null;
  let focusedCatalogIndex = null;
  let pinnedCatalogIndex = null;
  const artworkPositions = new Map();

  function clean(value) {
    return (value || "").trim();
  }

  function positionProductArtwork(image) {
    const source = image.currentSrc || image.src;
    let position = artworkPositions.get(source);
    if (!position) {
      const width = image.naturalWidth;
      const height = image.naturalHeight;
      if (!width || !height) throw new Error(`Product artwork has no dimensions: ${source}`);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Cannot inspect product artwork.");
      context.drawImage(image, 0, 0);
      const pixels = context.getImageData(0, 0, width, height).data;
      let left = width;
      let top = height;
      let right = -1;
      let bottom = -1;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (pixels[(y * width + x) * 4 + 3] <= 16) continue;
          left = Math.min(left, x);
          right = Math.max(right, x);
          top = Math.min(top, y);
          bottom = Math.max(bottom, y);
        }
      }
      if (right < left || bottom < top) throw new Error(`Product artwork is empty: ${source}`);
      const diagonal = Math.hypot(right - left + 1, bottom - top + 1);
      const imageWidth = Math.min(1.3, 0.9 * width / diagonal) * 100;
      const imageHeight = imageWidth * height / width;
      position = {
        width: imageWidth,
        left: 50 - (left + right + 1) / (2 * width) * imageWidth,
        top: 50 - (top + bottom + 1) / (2 * height) * imageHeight
      };
      artworkPositions.set(source, position);
    }
    image.style.setProperty("--art-width", `${position.width}%`);
    image.style.setProperty("--art-left", `${position.left}%`);
    image.style.setProperty("--art-top", `${position.top}%`);
  }

  function getDesignerNames(value) {
    const credit = clean(value);
    if (!credit) return [];
    return credit === "Charles and Ray Eames"
      ? ["Charles Eames", "Ray Eames"]
      : credit.split(/\s*,\s*/);
  }

  function normalizeObjectIconName(value) {
    return String(value || "")
      .replace(/\.png$/i, "")
      .toLowerCase()
      .replace(/^(chairs|glassware|lighting|other|storage|tables|toys entertainment)( category)?\s*-\s*/, "")
      .replace(/\s*\(2\)$/, "")
      .replace(/(\d)\.(\d)/g, "$1$2")
      .replace(/["']/g, "")
      .replace(/&/g, " and ")
      .replace(/eames/g, "")
      .replace(/\blcw\b/g, "")
      .replace(/\b60\b/g, "")
      .replace(/ottoman/g, "ottomon")
      .replace(/componibili classic big/g, "componibili class big")
      .replace(/nessino/g, "nesso")
      .replace(/burdundy/g, "burgundy")
      .replace(/\bmaple\b/g, "birch")
      .replace(/\btransparent\b/g, "")
      .replace(/[^a-z0-9]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  const objectIconByKey = new Map(objectIconFiles.map(function(file) {
    return [normalizeObjectIconName(file), encodeURI(`Object Graphics/pngs finished/all object icons/${file}`)];
  }));

  function getObjectIconPath(name, category) {
    const iconPath = objectIconByKey.get(normalizeObjectIconName(name));
    if (iconPath) return iconPath;

    console.error(`No exported object icon found for "${name}". Using a category illustration.`);
    const categoryIcon = priceCategoryIcons.find(function(item) {
      return item.category === category;
    }) || priceCategoryIcons.find(function(item) {
      return item.category === "Other";
    });
    return `Object%20Graphics/pngs/${categoryIcon.file}`;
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

  function showError(error) {
    const message = document.querySelector("#load-error");
    message.textContent = "The catalog data could not be loaded. Open this book through a local web server and check that MoMA Design Objects.csv is beside index.html.";
    message.hidden = false;
    console.error("Could not load MoMA Design Objects.csv:", error);
  }

  function parsePrice(value) {
    const cleaned = clean(value).replace(/[$,]/g, "");
    if (!cleaned) return null;
    const price = Number(cleaned);
    return Number.isFinite(price) && price > 0 ? price : null;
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
    });
  }

  function populateOverview(data) {
    const categoryCounts = new Map();
    data.forEach(function(row) {
      const category = clean(row[categoryField]) || "Unspecified";
      categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
    });

    const rankedCategories = Array.from(categoryCounts, function(entry) {
      return { name: entry[0], count: entry[1] };
    }).sort(function(a, b) {
      return b.count - a.count || a.name.localeCompare(b.name);
    });

    const filter = document.querySelector("#category-filter");
    rankedCategories.forEach(function(item) {
      const option = document.createElement("option");
      option.value = item.name;
      option.textContent = item.name;
      filter.appendChild(option);
    });
    initializeCategoryFilter();

    const designerFilter = document.querySelector("#designer-filter");
    const designerNames = new Set();
    data.forEach(function(row) {
      getDesignerNames(row["Designer/s"]).forEach(function(name) {
        designerNames.add(name);
      });
    });
    Array.from(designerNames).sort(function(a, b) {
      return a.localeCompare(b);
    }).forEach(function(name) {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      designerFilter.appendChild(option);
    });
  }

  function renderCategoryProfile(data) {
    const categoryCounts = new Map();
    data.forEach(function(row) {
      const category = clean(row[categoryField]) || "Unspecified";
      categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
    });

    const total = data.length;
    const categories = Array.from(categoryCounts, function(entry) {
      const icon = priceCategoryIcons.find(function(item) {
        return item.category === entry[0];
      }) || priceCategoryIcons.find(function(item) {
        return item.category === "Other";
      });
      return {
        name: entry[0],
        count: entry[1],
        percentage: entry[1] / total * 100,
        color: priceCategoryColors[entry[0]] || "#353535",
        icon: icon,
        label: timelineCategoryLabels[entry[0]] || entry[0].toUpperCase()
      };
    });
    const designers = new Map();
    data.forEach(function(row) {
      const credit = clean(row["Designer/s"]);
      if (!credit) return;
      const names = getDesignerNames(credit);
      const genders = clean(row["Designer/s Gender"]).split(/\s*,\s*/);
      if (names.length !== genders.length || genders.some(function(gender) { return gender !== "M" && gender !== "F"; })) {
        throw new Error(`Cannot match designers and gender values for ${credit}.`);
      }
      names.forEach(function(name, index) {
        if (designers.has(name) && designers.get(name) !== genders[index]) {
          throw new Error(`Conflicting gender values for ${name}.`);
        }
        designers.set(name, genders[index]);
      });
    });
    const designerCount = designers.size;
    const womenDesignerCount = Array.from(designers.values()).filter(function(gender) {
      return gender === "F";
    }).length;
    const featuredNames = ["Chair", "Storage", "Lighting"];
    const featured = featuredNames.map(function(name) {
      return categories.find(function(category) {
        return category.name === name;
      });
    }).filter(Boolean);
    const featuredCount = featured.reduce(function(sum, category) {
      return sum + category.count;
    }, 0);
    const featuredDesignerCredits = ["Anna Castelli Ferrieri", "Charles and Ray Eames", "Alvar Aalto"];
    const featuredDesignerListingCount = data.filter(function(row) {
      return featuredDesignerCredits.includes(clean(row["Designer/s"]));
    }).length;
    const featuredDesignerCount = ["Anna Castelli Ferrieri", "Charles Eames", "Ray Eames", "Alvar Aalto"].filter(function(name) {
      return designers.has(name);
    }).length;
    const swatchCategories = priceCategoryIcons.map(function(icon) {
      return categories.find(function(category) {
        return category.name === icon.category;
      });
    }).filter(Boolean).concat(categories.filter(function(category) {
      return !priceCategoryIcons.some(function(icon) {
        return icon.category === category.name;
      });
    }));

    categoryProfileSummary = {
      total: total,
      designerCount: designerCount,
      categoryCount: categories.length,
      categories: categories,
      featured: featured,
      featuredCount: featuredCount,
      featuredPercentage: featuredCount / total * 100,
      womenDesignerCount: womenDesignerCount,
      featuredDesignerCount: featuredDesignerCount,
      featuredDesignerListingCount: featuredDesignerListingCount
    };

    const totalDisplay = total.toLocaleString("en-US");
    const featuredCountDisplay = String(featuredDesignerCount);
    const totalElement = document.querySelector("#category-profile-total");
    const featuredDesignerPercentage = featuredDesignerListingCount / total * 100;
    const roundedFeaturedPercentage = Math.ceil(featuredDesignerPercentage);
    const almost = featuredDesignerPercentage < roundedFeaturedPercentage ? "almost " : "";
    const featuredLabel = `<span id="featured-designers-note" class="featured-designers-label" aria-hidden="true">Designers are credited on ${almost}<b>${roundedFeaturedPercentage}%</b><br> of the available products for sale.</span>`;
    if (totalDisplay.endsWith(featuredCountDisplay) && featuredDesignerCount > 0) {
      const remainder = totalDisplay.slice(0, -featuredCountDisplay.length);
      totalElement.innerHTML = `<span class="product-count-remainder">${remainder}</span><span class="featured-count-digit">${featuredCountDisplay}${featuredLabel}</span>`;
      totalElement.setAttribute("aria-label", `${totalDisplay} available products`);
    } else {
      totalElement.innerHTML = `<span class="product-count-remainder">${totalDisplay}</span><span class="featured-count-digit">${featuredLabel}</span>`;
      totalElement.setAttribute("aria-label", `${totalDisplay} available products`);
      document.querySelector("#featured-designers-note").prepend(`${featuredCountDisplay} `);
    }
    document.querySelector("#category-profile-folio-total").textContent = total.toLocaleString("en-US");
    const designerTotal = document.querySelector("#category-profile-designers");
    if (designerCount === 21 && womenDesignerCount === 2) {
      designerTotal.innerHTML = '2<span class="designer-count-remainder">1</span>';
    } else {
      designerTotal.textContent = designerCount.toLocaleString("en-US");
    }
    const ratio = womenDesignerCount / designerCount;
    const womenIcons = Math.round(ratio * 10);
    const ratioIcons = document.querySelector("#designer-ratio-icons");
    ratioIcons.setAttribute("aria-label", `${womenDesignerCount} of ${designerCount} designers are women, approximately ${Math.round(ratio * 100)} percent. Each figure represents approximately 10 percent.`);
    ratioIcons.innerHTML = Array.from({ length: 10 }, function(_, index) {
      const isWoman = index >= 10 - womenIcons;
      return `<svg class="${isWoman ? "is-woman" : ""}" viewBox="0 0 24 48" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="4"/><path d="M7 11h10c2 0 3 1 3.5 3l2.5 10c.5 2-2.5 3-3.1 1l-2.1-7v26c0 3-4 3-4 0V30h-3.6v14c0 3-4 3-4 0V18l-2.1 7c-.6 2-3.6 1-3.1-1L3.5 14C4 12 5 11 7 11Z"/></svg>`;
    }).join("");
    document.querySelector("#designer-ratio-note").innerHTML = `Only about <strong>${Math.round(ratio * 100)}%</strong> of represented designers are women.`;
    document.querySelector("#category-profile-category-count").textContent = categories.length.toLocaleString("en-US");
    document.querySelector("#category-profile-swatches").innerHTML = swatchCategories.map(function(category) {
      return `<i class="category-profile-swatch" data-category="${escapeHtml(category.name)}" style="--category-color:${category.color}" title="${escapeHtml(category.label)}"></i>`;
    }).join("");

    const minorOrder = ["Other", "Toys/ Entertainment", "Table", "Glassware"];
    const minor = categories.filter(function(category) {
      return featuredNames.indexOf(category.name) === -1;
    }).sort(function(a, b) {
      const aRank = minorOrder.indexOf(a.name);
      const bRank = minorOrder.indexOf(b.name);
      return (aRank < 0 ? minorOrder.length : aRank) -
        (bRank < 0 ? minorOrder.length : bRank) ||
        a.count - b.count ||
        a.name.localeCompare(b.name);
    });
    const major = ["Lighting", "Storage", "Chair"].map(function(name) {
      return categories.find(function(category) {
        return category.name === name;
      });
    }).filter(Boolean);
    document.querySelector("#category-profile-minor").innerHTML = minor.map(function(category) {
      return `<div class="category-profile-minor" data-category="${escapeHtml(category.name)}" style="--category-color:${category.color}">
        <span>${escapeHtml(category.label)}</span>
        <span>${category.count} / ${Math.round(category.percentage)}%</span>
      </div>`;
    }).join("");
    document.querySelector("#category-profile-major").innerHTML = major.map(function(category) {
      return `<article class="category-profile-major" data-category="${escapeHtml(category.name)}" style="--category-color:${category.color};--category-share:${category.percentage}">
        <img src="Object%20Graphics/pngs/${category.icon.file}" alt="${escapeHtml(category.label)} category illustration">
        <div class="category-profile-major-copy">
          <h3>${escapeHtml(category.label)}</h3>
          <span>${category.count} LISTINGS</span>
        </div>
        <strong>${Math.round(category.percentage)}%</strong>
      </article>`;
    }).join("");
  }

  function createPriceBins(listings, minimum, maximum) {
    const binTotal = 16;
    const logMinimum = Math.log(minimum);
    const logRange = Math.log(maximum) - logMinimum;
    const bins = Array.from({ length: binTotal }, function() {
      return [];
    });
    listings.forEach(function(listing) {
      const position = (Math.log(listing.price) - logMinimum) / logRange;
      const index = Math.min(binTotal - 1, Math.floor(position * binTotal));
      bins[index].push(listing);
    });
    bins.forEach(function(bin) {
      bin.sort(function(a, b) {
        return a.price - b.price || a.name.localeCompare(b.name);
      });
    });
    return bins;
  }

  function renderPriceDistribution(data) {
    const currency = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    });
    const listings = data.map(function(row, index) {
      return {
        index: index,
        name: clean(row[productField]) || "Untitled object",
        category: clean(row[categoryField]) || "Other",
        price: parsePrice(row["Price ($)"]),
        designer: clean(row["Designer/s"]) || "Designer not listed",
        year: clean(row["Year Designed"]) || "Year not listed",
        manufacturer: clean(row["Manufacturers"])
      };
    }).filter(function(listing) {
      return listing.price !== null;
    });
    if (!listings.length) {
      throw new Error("The CSV did not contain any product listings with a positive price.");
    }

    const rawMinimum = Math.min.apply(null, listings.map(function(listing) {
      return listing.price;
    }));
    const rawMaximum = Math.max.apply(null, listings.map(function(listing) {
      return listing.price;
    }));
    const minimum = rawMinimum === rawMaximum ? rawMinimum / Math.sqrt(10) : rawMinimum;
    const maximum = rawMinimum === rawMaximum ? rawMaximum * Math.sqrt(10) : rawMaximum;
    const logMinimum = Math.log(minimum);
    const logRange = Math.log(maximum) - logMinimum;
    const bins = createPriceBins(listings, minimum, maximum);
    const binTotal = bins.length;

    priceListings = listings;
    const orderedListings = listings.slice().sort(function(a, b) {
      return a.price - b.price || a.name.localeCompare(b.name);
    });
    const medianPrice = orderedListings[Math.floor(orderedListings.length / 2)].price;
    const medianListing = orderedListings.find(function(listing) {
      return listing.price === medianPrice && /Glacier Blue/i.test(listing.name);
    }) || orderedListings[Math.floor(orderedListings.length / 2)];
    const highestPrice = orderedListings[orderedListings.length - 1].price;
    const highestListing = orderedListings.find(function(listing) {
      return listing.price === highestPrice && /Cooper Lacquer/i.test(listing.name);
    }) || orderedListings[orderedListings.length - 1];
    priceSpotlights = {
      1: orderedListings[0],
      2: medianListing,
      3: highestListing
    };

    const plotLeft = 59;
    const plotRight = 707;
    const plotTop = 150;
    const plotBottom = 650;
    const dotSpacing = 19.5;
    const binMarkup = bins.map(function(bin, binIndex) {
      const x = plotLeft + ((binIndex + 0.5) / binTotal) * (plotRight - plotLeft);
      return bin.map(function(listing, stackIndex) {
        const y = plotBottom - dotSpacing * (stackIndex + 0.5);
        const color = priceCategoryColors[listing.category] || "#353535";
        const label = `${listing.name} / ${listing.designer} / ${listing.year} / ${listing.category} / ${currency.format(listing.price)}`;
        return `<circle class="price-dot" data-listing-index="${listing.index}" data-page-side="${x < 547 ? "left" : "right"}" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="9.5" fill="${color}" role="button" aria-label="${escapeHtml(label)}" aria-pressed="false">
          <title>${escapeHtml(label)}</title>
        </circle>`;
      }).join("");
    }).join("");
    const tickValues = [
      { value: 20, label: "$20" },
      { value: 100, label: "$100" },
      { value: 500, label: "$500" },
      { value: 2000, label: "$2,000" },
      { value: 18000, label: "$18,000" }
    ];
    const tickMarkup = tickValues.map(function(tick) {
      const value = tick.value;
      const position = (Math.log(value) - logMinimum) / logRange;
      const x = plotLeft + position * (plotRight - plotLeft);
      return `<g class="price-axis-tick">
        <path d="M${x.toFixed(2)} ${plotBottom}v8"></path>
        <text x="${x.toFixed(2)}" y="${plotBottom + 29}" text-anchor="middle">${tick.label}</text>
      </g>`;
    }).join("");
    const legendPositions = [
      { x: 637, y: 91 },
      { x: 695, y: 96 },
      { x: 755, y: 96 },
      { x: 822, y: 92 },
      { x: 870, y: 93 },
      { x: 934, y: 93 },
      { x: 1007, y: 87 }
    ];
    const legendMarkup = priceCategoryIcons.map(function(item, index) {
      const position = legendPositions[index];
      const file = `Object%20Graphics/pngs%20finished/object%20category%20icons%20simple/${item.simpleFile}`;
      const label = {
        Lighting: "LIGHTING",
        Storage: "STORAGE",
        Chair: "CHAIRS",
        Glassware: "GLASSWARE",
        "Toys/ Entertainment": "TOYS / ENT.",
        Table: "TABLES",
        Other: "OTHER"
      }[item.category] || item.category.toUpperCase();
      const labelX = position.x + 52.2 + (item.category === "Toys/ Entertainment" ? 12 : 0);
      return `<g data-category="${escapeHtml(item.category)}">
        <title>${escapeHtml(item.category)}</title>
        <image href="${file}" x="${position.x}" y="${position.y}" width="104.4" height="104.4" preserveAspectRatio="xMidYMid meet"></image>
        <text class="price-category-label" x="${labelX}" y="205" text-anchor="middle">${escapeHtml(label)}</text>
      </g>`;
    }).join("");
    const maximumStack = Math.max.apply(null, bins.map(function(bin) {
      return bin.length;
    }));
    const dotCount = listings.length;
    document.querySelector("#price-summary-count").textContent = String(dotCount);
    document.querySelector("#price-summary-range").textContent = `${currency.format(rawMinimum)} – ${currency.format(rawMaximum)}`;
    function createSvgMarkup(copy) {
      const dots = binMarkup.replace(/data-page-side="(left|right)"/g, function(match, side) {
        const focusable = (copy === "primary" && side === "left") ||
          (copy === "secondary" && side === "right");
        return `${match} tabindex="${focusable ? "0" : "-1"}"${focusable ? "" : ' aria-hidden="true"'}`;
      });
      return `
      <svg class="price-distribution-svg" data-price-copy="${copy}" viewBox="0 0 1094 768" role="group" aria-label="${copy === "primary" ? "Price distribution, left half" : "Price distribution, right half"}" preserveAspectRatio="xMidYMid meet">
        <g class="price-category-legend" aria-hidden="true">${legendMarkup}</g>
        <g class="price-gridlines" aria-hidden="true">
          <path d="M${plotLeft} ${plotBottom - dotSpacing * 10}H${plotRight}M${plotLeft} ${plotBottom - dotSpacing * 20}H${plotRight}"></path>
        </g>
        <path class="price-axis" d="M${plotLeft} ${plotTop}V${plotBottom}H${plotRight + 10}"></path>
        <g class="price-y-ticks" aria-hidden="true">
          <path d="M${plotLeft - 7} ${plotBottom - dotSpacing * 10}h15M${plotLeft - 7} ${plotBottom - dotSpacing * 20}h15"></path>
          <text x="${plotLeft - 13}" y="${plotBottom - dotSpacing * 10 + 7}" text-anchor="end">10</text>
          <text x="${plotLeft - 13}" y="${plotBottom - dotSpacing * 20 + 7}" text-anchor="end">20</text>
        </g>
        <g class="price-distribution-dots">${dots}</g>
        <g class="price-x-ticks" aria-hidden="true">${tickMarkup}</g>
        <g class="price-axis-labels" aria-hidden="true">
          <text x="${plotLeft + 105}" y="${plotBottom + 55}" text-anchor="middle">Product Price (USD · log scale)</text>
          <text transform="translate(30 ${plotTop + 425}) rotate(-90)" text-anchor="middle"># of Product Listings</text>
        </g>
      </svg>`;
    }
    const histogram = document.querySelector("#price-distribution-chart");
    const rightHistogram = document.querySelector("#price-distribution-chart-right");
    histogram.innerHTML = createSvgMarkup("primary");
    rightHistogram.innerHTML = createSvgMarkup("secondary");

    histogram.setAttribute(
      "aria-label",
      `Price distribution histogram across the whole spread with ${dotCount} product listings in 16 logarithmic intervals from ${currency.format(minimum)} to ${currency.format(maximum)}. The horizontal axis shows product price in U.S. dollars; the vertical axis shows the number of product listings per price range. Each dot represents one listing and is colored by category: yellow for lighting, red for storage, blue for chairs, gray for glassware, green for toys, brown for tables, and charcoal for other objects. Stacks run from lower to higher prices; the largest interval has ${maximumStack} listings.`
    );
    rightHistogram.setAttribute(
      "aria-label",
      "Right half of the same interactive price distribution; focus a visible dot for listing details."
    );
    [histogram, rightHistogram].forEach(function(chart) {
      chart.addEventListener("pointerover", handlePricePointerOver);
      chart.addEventListener("pointerout", handlePricePointerOut);
      chart.addEventListener("focusin", handlePriceFocusIn);
      chart.addEventListener("focusout", handlePriceFocusOut);
      chart.addEventListener("click", handlePriceDotClick);
      chart.addEventListener("keydown", handlePriceDotKeydown);
    });
    renderPriceSpotlight();
  }

  function findDesignExtremes(data) {
    const datedListings = data.map(function(row, index) {
      const designYears = parseYears(row["Year Designed"]);
      return {
        index: index,
        name: clean(row[productField]) || "Untitled object",
        category: clean(row[categoryField]) || "Other",
        designer: clean(row["Designer/s"]) || "Designer not listed",
        year: clean(row["Year Designed"]) || "Year not listed",
        designYears: designYears,
        manufacturer: clean(row["Manufacturers"]),
        price: parsePrice(row["Price ($)"])
      };
    }).filter(function(listing) {
      return listing.designYears.length > 0 &&
        parseYears(data[listing.index]["Date Acquired (into MoMA's Collection)"]).length > 0;
    });

    if (!datedListings.length) return;

    const earliest = datedListings.slice().sort(function(a, b) {
      return a.designYears[0] - b.designYears[0] ||
        a.name.localeCompare(b.name) ||
        a.index - b.index;
    })[0];
    const latest = datedListings.slice().sort(function(a, b) {
      return b.designYears[0] - a.designYears[0] ||
        a.name.localeCompare(b.name) ||
        a.index - b.index;
    })[0];
    designExtremes = [earliest, latest];
  }

  function getPriceDot(target) {
    return target instanceof Element ? target.closest(".price-dot") : null;
  }

  function renderPriceSpotlight() {
    const storyListing = priceStage > 0 && priceStage <= 3 ? priceSpotlights[priceStage] : null;
    const activeIndex = pinnedPriceIndex !== null
      ? pinnedPriceIndex
      : focusedPriceIndex !== null
        ? focusedPriceIndex
        : hoveredPriceIndex !== null
          ? hoveredPriceIndex
          : storyListing
            ? storyListing.index
            : null;
    const activeListing = activeIndex === null
      ? null
      : priceListings.find(function(listing) {
        return listing.index === activeIndex;
      });
    const mode = pinnedPriceIndex !== null || hoveredPriceIndex !== null || focusedPriceIndex !== null
      ? "dot"
      : storyListing
        ? "story"
        : null;
    const stageNames = { 1: "Lowest price", 2: "Median price", 3: "Highest price" };
    const defaultPositions = {
      1: { x: 111, y: 278 },
      2: { x: 453, y: 270 },
      3: { x: 693, y: 270 }
    };
    document.querySelector(".price-distribution-page").closest(".spread-state")
      .classList.toggle("has-price-spotlight", activeIndex !== null);
    document.querySelectorAll(".price-distribution-svg").forEach(function(svg) {
      const copy = svg.dataset.priceCopy;
      const cardId = `price-card-${copy}`;
      svg.classList.toggle("has-spotlight", activeIndex !== null);
      svg.querySelectorAll(".price-dot").forEach(function(dot) {
        const selected = activeIndex !== null && Number(dot.dataset.listingIndex) === activeIndex;
        dot.classList.toggle("is-muted", activeIndex !== null && !selected);
        dot.classList.toggle("is-spotlight", selected);
        dot.setAttribute("aria-pressed", pinnedPriceIndex === Number(dot.dataset.listingIndex) ? "true" : "false");
        if (selected) dot.setAttribute("aria-describedby", cardId);
        else dot.removeAttribute("aria-describedby");
      });
      svg.querySelectorAll(".price-category-legend g").forEach(function(group) {
        group.classList.toggle("is-muted", activeListing !== null && group.dataset.category !== activeListing.category);
      });
      const oldCard = svg.querySelector(".price-product-popup");
      if (oldCard) oldCard.remove();
      if (!activeListing) return;

      let position = defaultPositions[priceStage];
      if (mode === "dot") {
        const activeDot = svg.querySelector(`.price-dot[data-listing-index="${activeIndex}"]`);
        const dotX = activeDot ? Number(activeDot.getAttribute("cx")) : 400;
        position = {
          x: dotX < 280 ? 111 : dotX < 570 ? 453 : 693,
          y: 270
        };
      }

      const kicker = mode === "story" ? stageNames[priceStage] : "Listing detail";
      const popup = `<svg class="price-product-popup" x="${position.x}" y="${position.y}" width="357.5" height="462.5" viewBox="0 0 286 370">
        <foreignObject class="price-object-popup-foreign" width="286" height="370">
          ${productPopupMarkup(activeListing, cardId, kicker)}
        </foreignObject>
      </svg>`;
      svg.insertAdjacentHTML("beforeend", popup);
    });
  }

  function currencyFormat(price) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(price);
  }

  function productPopupMarkup(listing, cardId, kicker, hideMissingPrice) {
    const categoryColor = priceCategoryColors[listing.category] || "#353535";
    const artworkFile = getObjectIconPath(listing.name, listing.category);
    const makerMarkup = listing.manufacturer
      ? `<span class="price-object-maker">${escapeHtml(listing.manufacturer)}</span>`
      : "";
    const price = listing.price === null ? "Not listed" : currencyFormat(listing.price);
    const priceMarkup = listing.price === null && hideMissingPrice
      ? ""
      : `<span class="price-tag price-object-price">${escapeHtml(price)}</span>`;
    return `<div xmlns="http://www.w3.org/1999/xhtml" class="price-object-popup product-detail-popup" id="${cardId}" role="tooltip" style="--price-category-color:${categoryColor}">
      ${kicker ? `<div class="price-object-kicker">${escapeHtml(kicker)}</div>` : ""}
      <article class="price-object-card">
        <h2 class="price-object-name">${escapeHtml(listing.name)}</h2>
        <span class="price-object-designer">${escapeHtml(listing.designer)}</span>
        <span class="price-object-meta">${escapeHtml(listing.year)} / ${escapeHtml(listing.category)}</span>
        ${makerMarkup}
        <div class="price-object-art">
          <img src="${escapeHtml(artworkFile)}" alt="${escapeHtml(`Illustration of ${listing.name}`)}">
        </div>
        ${priceMarkup}
      </article>
    </div>`;
  }

  function handlePricePointerOver(event) {
    const dot = getPriceDot(event.target);
    if (!dot || (event.relatedTarget instanceof Node && dot.contains(event.relatedTarget)) || pinnedPriceIndex !== null) return;
    hoveredPriceIndex = Number(dot.dataset.listingIndex);
    renderPriceSpotlight();
  }

  function handlePricePointerOut(event) {
    const fromDot = getPriceDot(event.target);
    const fromPopup = event.target instanceof Element ? event.target.closest(".price-object-popup") : null;
    if ((!fromDot && !fromPopup) || pinnedPriceIndex !== null) return;
    const nextTarget = event.relatedTarget instanceof Element ? event.relatedTarget : null;
    if (nextTarget && (
      (fromDot && fromDot.contains(nextTarget)) ||
      nextTarget.closest(".price-dot, .price-object-popup")
    )) return;
    hoveredPriceIndex = null;
    renderPriceSpotlight();
  }

  function handlePriceFocusIn(event) {
    const dot = getPriceDot(event.target);
    if (!dot || pinnedPriceIndex !== null) return;
    hoveredPriceIndex = null;
    focusedPriceIndex = Number(dot.dataset.listingIndex);
    renderPriceSpotlight();
  }

  function handlePriceFocusOut(event) {
    if (!getPriceDot(event.target) || pinnedPriceIndex !== null) return;
    if (getPriceDot(event.relatedTarget)) return;
    focusedPriceIndex = null;
    renderPriceSpotlight();
  }

  function handlePriceDotClick(event) {
    const dot = getPriceDot(event.target);
    if (!dot) return;
    const index = Number(dot.dataset.listingIndex);
    if (pinnedPriceIndex === index) {
      pinnedPriceIndex = null;
      hoveredPriceIndex = null;
    } else {
      pinnedPriceIndex = index;
      hoveredPriceIndex = index;
    }
    renderPriceSpotlight();
  }

  function handlePriceDotKeydown(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    const dot = getPriceDot(event.target);
    if (!dot) return;
    event.preventDefault();
    dot.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  }

  function setPriceStage(stage, completedCycle) {
    priceStage = stage;
    priceCycleComplete = Boolean(completedCycle);
    hoveredPriceIndex = null;
    focusedPriceIndex = null;
    pinnedPriceIndex = null;
    renderPriceSpotlight();
    updateNavigation();
  }

  function advanceExperience() {
    if (isTurning) return;
    if (activeScene === 1 && contextStage < 12) {
      setContextStage(contextStage === 6 ? 8 : contextStage + 1);
      return;
    }
    if (activeScene === 3 && !priceCycleComplete) {
      setPriceStage(priceStage + 1, priceStage === 3);
      return;
    }
    if (activeScene === 2 && categoryProfileStage < 12) {
      setCategoryProfileStage(categoryProfileStage + 1);
      return;
    }
    if (activeScene === 4 && !timelineExtremesRevealed) {
      setTimelineExtremesVisible(true);
      return;
    }
    if (activeScene === 4 && !timelineAcquisitionRevealed) {
      setTimelineAcquisitionVisible(true);
      return;
    }
    goToScene(activeScene + 1);
  }

  function retreatExperience() {
    if (isTurning) return;
    if (activeScene === 1 && contextStage > 0) {
      setContextStage(contextStage === 8 ? 6 : contextStage - 1);
      return;
    }
    if (activeScene === 2 && categoryProfileStage > 0) {
      setCategoryProfileStage(categoryProfileStage - 1);
      return;
    }
    if (activeScene === 3) {
      if (priceCycleComplete) setPriceStage(3, false);
      else if (priceStage > 0) setPriceStage(priceStage - 1, false);
      else goToScene(activeScene - 1);
      return;
    }
    if (activeScene === 4 && timelineAcquisitionRevealed) {
      setTimelineAcquisitionVisible(false);
      return;
    }
    if (activeScene === 4 && timelineExtremesRevealed) {
      setTimelineExtremesVisible(false);
      return;
    }
    goToScene(activeScene - 1);
  }

  function setContextStage(stage) {
    contextStage = stage;
    document.querySelector(".context-process-spread").dataset.contextStage = String(stage);
    if (stage === 12 && products.length) renderContextObjectIcons();
    updateNavigation();
  }

  function setTimelineExtremesVisible(visible) {
    timelineExtremesRevealed = visible;
    document.querySelector(".timeline-spread").classList.toggle("has-extreme-spotlight", visible);
    updateNavigation();
  }

  function setTimelineAcquisitionVisible(visible) {
    timelineAcquisitionRevealed = visible;
    const spread = document.querySelector(".timeline-spread");
    spread.classList.toggle("has-acquisition-spotlight", visible);
    const popup = spread.querySelector(".timeline-acquisition-popup-foreign");
    if (popup) popup.setAttribute("aria-hidden", String(!visible));
    updateNavigation();
  }

  function setCategoryProfileStage(stage) {
    categoryProfileStage = stage;
    const stageNames = ["base", "products", "designer-ratio", "women-ratio", "women-portraits", "four-portraits", "four-designers", "base", "category-overview", "chairs", "storage", "lighting", "combined"];
    document.querySelector(".category-profile-spread").dataset.categoryStage = stageNames[stage];

    document.querySelector("#designer-ratio").hidden = stage < 2 || stage > 6;
    document.querySelector("#designer-ratio-note").hidden = stage < 3 || stage > 6;
    document.querySelector("#designer-portraits").hidden = stage < 4 || stage > 6;
    document.querySelectorAll(".portrait-extra").forEach(function(portrait) {
      portrait.hidden = stage !== 5 && stage !== 6;
    });
    const insight = document.querySelector("#category-profile-insight");
    insight.hidden = stage < 9;
    insight.classList.toggle("is-aggregate", stage === 12);
    if (stage >= 9 && categoryProfileSummary) {
      const kicker = document.querySelector("#category-profile-insight-kicker");
      const value = document.querySelector("#category-profile-insight-value");
      const copy = document.querySelector("#category-profile-insight-copy");
      if (stage < 12) {
        const category = categoryProfileSummary.categories.find(function(item) {
          return item.name === ["Chair", "Storage", "Lighting"][stage - 9];
        });
        if (category) {
          kicker.textContent = `CATEGORY SPOTLIGHT / 0${stage - 8}`;
          insight.style.setProperty("--category-color", category.color);
          value.innerHTML = `${escapeHtml(category.label)} / <span>${Math.round(category.percentage)}%</span>`;
          copy.innerHTML = `<span>${category.count}</span> of ${categoryProfileSummary.total} listings.`;
        }
      } else if (stage === 12) {
        kicker.textContent = "THE BIG THREE";
        value.textContent = `≈ ${Math.round(categoryProfileSummary.featuredPercentage)}%`;
        copy.textContent = `${categoryProfileSummary.featuredCount} of ${categoryProfileSummary.total} listings are chairs, storage, and lighting (${categoryProfileSummary.featuredPercentage.toFixed(1)}%).`;
      }
    }
    updateNavigation();
  }

  function resetPriceSequence() {
    priceStage = 0;
    priceCycleComplete = false;
    hoveredPriceIndex = null;
    focusedPriceIndex = null;
    pinnedPriceIndex = null;
    renderPriceSpotlight();
  }

  function parseYears(value) {
    const matches = String(value || "").match(/\b\d{4}\b/g) || [];
    return Array.from(new Set(matches.map(Number))).sort(function(a, b) {
      return a - b;
    });
  }

  function renderBookTimeline(data) {
    const acquisitionSourceCounts = data.reduce(function(counts, row) {
      const source = clean(row["Gifted By (If Interesting/ Relevant)"]).toLowerCase();
      const key = source === "manufacturer"
        ? "manufacturer"
        : source === "designer"
          ? "designer"
          : "other";
      counts[key] += 1;
      return counts;
    }, { manufacturer: 0, designer: 0, other: 0 });
    timelineAcquisitionSummary = {
      total: data.length,
      sources: [
        { key: "manufacturer", label: "MANUFACTURER" },
        { key: "designer", label: "DESIGNER" },
        { key: "other", label: "OTHER" }
      ].map(function(source) {
        return {
          key: source.key,
          label: source.label,
          count: acquisitionSourceCounts[source.key],
          percentage: acquisitionSourceCounts[source.key] / data.length * 100
        };
      })
    };

    const datedListings = data.map(function(row, index) {
      const designYears = parseYears(row["Year Designed"]);
      return {
        index: index,
        name: clean(row[productField]) || "Untitled object",
        category: clean(row[categoryField]) || "Unspecified",
        designYears: designYears,
        designYear: designYears.length ? designYears[0] : null,
        acquisitionYears: parseYears(row["Date Acquired (into MoMA's Collection)"])
      };
    }).filter(function(listing) {
      return listing.designYear !== null && listing.acquisitionYears.length > 0;
    });

    const groupedListings = new Map();
    datedListings.forEach(function(listing) {
      const baseName = listing.name.split(/\s+-\s+/)[0].trim();
      const key = JSON.stringify([listing.category, baseName.toLowerCase(), listing.designYear]);
      const group = groupedListings.get(key);
      if (group) {
        group.indices.push(listing.index);
        group.name = baseName;
        group.designYears = Array.from(new Set(group.designYears.concat(listing.designYears)))
          .sort(function(a, b) { return a - b; });
        group.acquisitionYears = Array.from(new Set(group.acquisitionYears.concat(listing.acquisitionYears)))
          .sort(function(a, b) { return a - b; });
      } else {
        groupedListings.set(key, Object.assign({}, listing, { indices: [listing.index] }));
      }
    });
    const listings = Array.from(groupedListings.values());

    const leftChart = document.querySelector("#book-timeline-chart-left");
    const rightChart = document.querySelector("#book-timeline-chart-right");
    if (!listings.length) {
      const emptyMessage = "No listings with both a design year and an acquisition year are available for this timeline.";
      leftChart.textContent = emptyMessage;
      rightChart.textContent = emptyMessage;
      return;
    }

    listings.sort(function(a, b) {
      const aOrder = timelineCategoryOrder.indexOf(a.category);
      const bOrder = timelineCategoryOrder.indexOf(b.category);
      const aRank = aOrder < 0 ? timelineCategoryOrder.length : aOrder;
      const bRank = bOrder < 0 ? timelineCategoryOrder.length : bOrder;
      return aRank - bRank ||
        a.category.localeCompare(b.category) ||
        a.designYear - b.designYear ||
        a.name.localeCompare(b.name) ||
        a.index - b.index;
    });

    const allYears = listings.reduce(function(years, listing) {
      return years.concat([listing.designYear], listing.acquisitionYears);
    }, []);
    const firstTickYear = Math.floor(Math.min.apply(null, allYears) / 10) * 10;
    const currentYear = new Date().getFullYear();
    let lastTickYear = Math.max(
      Math.ceil(Math.max.apply(null, allYears) / 10) * 10,
      Math.ceil(currentYear / 10) * 10
    );
    if (lastTickYear === firstTickYear) lastTickYear += 10;

    const width = 1094;
    const plotLeft = 214;
    const plotRight = 1070;
    const plotTop = 244;
    const rowSpacing = Math.min(16, 340 / listings.length);
    const groupSpacing = 10;
    let nextY = plotTop;
    const categories = Array.from(new Set(listings.map(function(listing) {
      return listing.category;
    })));
    const groups = categories.map(function(category) {
      const groupListings = listings.filter(function(listing) {
        return listing.category === category;
      });
      const groupHeight = Math.max(20, groupListings.length * rowSpacing);
      const startY = nextY + (groupHeight - groupListings.length * rowSpacing) / 2;
      let rowY = startY;
      groupListings.forEach(function(listing) {
        listing.y = rowY;
        rowY += rowSpacing;
      });
      const group = {
        category: category,
        listings: groupListings,
        startY: startY,
        endY: rowY - rowSpacing
      };
      nextY += groupHeight + groupSpacing;
      return group;
    });
    const axisY = nextY - groupSpacing + 16;
    const halfWidth = width / 2;
    const xPosition = function(year) {
      return plotLeft + ((year - firstTickYear) / (lastTickYear - firstTickYear)) * (plotRight - plotLeft);
    };

    const axisMarkup = [];
    for (let year = firstTickYear; year <= lastTickYear; year += 10) {
      const x = xPosition(year);
      const anchor = year === firstTickYear ? "start" : year === lastTickYear ? "end" : "middle";
      axisMarkup.push(`<line class="book-timeline-gridline" x1="${x.toFixed(2)}" y1="${plotTop - 8}" x2="${x.toFixed(2)}" y2="${axisY}"></line>
        <text class="book-timeline-axis-label" x="${x.toFixed(2)}" y="${axisY + 18}" text-anchor="${anchor}">${year}</text>`);
    }
    axisMarkup.push(`<line class="book-timeline-axis" x1="${plotLeft}" y1="${axisY}" x2="${plotRight}" y2="${axisY}"></line>`);
    const currentX = xPosition(currentYear);
    const currentLabelWidth = 74;
    const currentLabelX = Math.min(
      plotRight - currentLabelWidth,
      Math.max(plotLeft, currentX - currentLabelWidth / 2)
    );
    axisMarkup.push(`<line class="book-timeline-current-line" x1="${currentX.toFixed(2)}" y1="${plotTop - 8}" x2="${currentX.toFixed(2)}" y2="${axisY}"></line>
      <rect class="book-timeline-current-tag" x="${currentLabelX.toFixed(2)}" y="${plotTop - 29}" width="${currentLabelWidth}" height="16" rx="2"></rect>
      <text class="book-timeline-current-label" x="${(currentLabelX + currentLabelWidth / 2).toFixed(2)}" y="${plotTop - 18}" text-anchor="middle">NOW / ${currentYear}</text>`);

    let previousCategoryLabelY = plotTop - 20;
    const categoryMarkup = groups.map(function(group) {
      const label = timelineCategoryLabels[group.category] || group.category.toUpperCase();
      const centeredLabelY = group.startY + (group.endY - group.startY) / 2 + 3;
      const labelY = Math.max(centeredLabelY, previousCategoryLabelY + 20);
      previousCategoryLabelY = labelY;
      const icon = priceCategoryIcons.find(function(item) {
        return item.category === group.category;
      }) || priceCategoryIcons.find(function(item) {
        return item.category === "Other";
      });
      const iconFile = `Object%20Graphics/pngs/${icon.file}`;
      return `<image class="book-timeline-category-icon" href="${iconFile}" x="4" y="${(labelY - 19).toFixed(2)}" width="25" height="23" preserveAspectRatio="xMidYMid meet"></image>
        <text class="book-timeline-category-label" x="34" y="${(labelY + 2).toFixed(2)}">${escapeHtml(label)} <tspan class="book-timeline-category-count">· ${group.listings.length}</tspan></text>`;
    }).join("");

    function createProductMarkup(side) {
      return listings.map(function(listing) {
        const color = priceCategoryColors[listing.category] || priceCategoryColors.Other;
        const designX = xPosition(listing.designYear);
        const rowSide = designX < halfWidth ? "left" : "right";
        const focusable = side === rowSide;
        const designExtreme = designExtremes.find(function(extreme) {
          return listing.indices.includes(extreme.index);
        });
        const extremeDescription = focusable && designExtreme
          ? ` aria-describedby="timeline-extreme-card-${designExtreme.index}"`
          : "";
        const acquisitionLines = listing.acquisitionYears.map(function(year) {
          return `<line class="book-timeline-connector" x1="${designX.toFixed(2)}" y1="${listing.y.toFixed(2)}" x2="${xPosition(year).toFixed(2)}" y2="${listing.y.toFixed(2)}" stroke="${color}"></line>`;
        }).join("");
        const acquisitionDots = listing.acquisitionYears.map(function(year) {
          return `<circle class="book-timeline-acquisition-dot" cx="${xPosition(year).toFixed(2)}" cy="${listing.y.toFixed(2)}" r="4.3" stroke="${color}"></circle>`;
        }).join("");
        const acquisitionDescription = `acquired ${listing.acquisitionYears.join(", ")}`;
        const variants = listing.indices.length > 1 ? ` ${listing.indices.length} listing variants.` : "";
        const label = `${listing.name}. ${listing.category}. Designed ${listing.designYear}; ${acquisitionDescription}.${variants}`;
        return `<g class="book-timeline-product-row${designExtreme ? " is-design-extreme" : ""}" data-listing-index="${listing.index}" tabindex="${focusable ? "0" : "-1"}"${focusable ? "" : ' aria-hidden="true"'}${extremeDescription} role="img" aria-label="${escapeHtml(label)}">
          <title>${escapeHtml(label)}</title>
          ${acquisitionLines}
          ${acquisitionDots}
          <circle class="book-timeline-design-dot" cx="${designX.toFixed(2)}" cy="${listing.y.toFixed(2)}" r="4.6" fill="${color}"></circle>
        </g>`;
      }).join("");
    }

    function createDesignExtremePopups(side) {
      return designExtremes.map(function(extreme, index) {
        const listing = listings.find(function(item) {
          return item.indices.includes(extreme.index);
        });
        if (!listing) return "";

        const designX = xPosition(listing.designYear);
        const listingSide = designX < halfWidth ? "left" : "right";
        if (listingSide !== side) return "";

        const period = index === 0 ? "earliest designed" : "most recently designed";
        const year = extreme.designYears[0];
        const popupWidth = 286;
        const popupHeight = 370;
        const popupX = side === "left"
          ? Math.max(plotLeft, Math.min(designX + 24, halfWidth - popupWidth - 8))
          : Math.max(halfWidth + 8, Math.min(designX - popupWidth - 24, width - popupWidth - 8));
        const maxPopupY = Math.max(plotTop + 20, axisY - popupHeight - 20);
        const popupY = Math.max(plotTop + 20, Math.min(listing.y - popupHeight / 2, maxPopupY));
        const cardId = `timeline-extreme-card-${extreme.index}`;

        return `<foreignObject class="timeline-extreme-popup-foreign" x="${popupX.toFixed(2)}" y="${popupY.toFixed(2)}" width="${popupWidth}" height="${popupHeight}">
          ${productPopupMarkup(extreme, cardId, `${period} / ${year}`, true)}
        </foreignObject>`;
      }).join("");
    }

    function createAcquisitionSourcePopup(side) {
      if (side !== "right" || !timelineAcquisitionSummary) return "";

      const popupWidth = 286;
      const popupHeight = 370;
      const popupX = halfWidth + (halfWidth - popupWidth) / 2;
      const popupY = Math.max(plotTop + 12, Math.min(plotTop + 24, axisY - popupHeight - 12));
      const sourceRows = timelineAcquisitionSummary.sources.map(function(source) {
        return `<div class="timeline-acquisition-source-row is-${source.key}">
          <div><strong>${source.label}</strong><small>${source.count} listings</small></div>
          <span>${Math.round(source.percentage)}%</span>
        </div>`;
      }).join("");
      const description = timelineAcquisitionSummary.sources.map(function(source) {
        return `${source.label.toLowerCase()}: ${source.count} listings, ${source.percentage.toFixed(1)} percent`;
      }).join("; ");

      return `<foreignObject class="timeline-acquisition-popup-foreign" x="${popupX.toFixed(2)}" y="${popupY.toFixed(2)}" width="${popupWidth}" height="${popupHeight}" aria-hidden="true">
        <div xmlns="http://www.w3.org/1999/xhtml" class="price-object-popup timeline-acquisition-popup" role="note" aria-label="${escapeHtml(description)}">
          <div class="price-object-kicker">gift source / ${timelineAcquisitionSummary.total}</div>
          <article class="price-object-card timeline-acquisition-card">
            <h2 class="price-object-name">How did they arrive?</h2>
            <p class="timeline-acquisition-intro">${timelineAcquisitionSummary.total} product listings, by gift source</p>
            <div class="timeline-acquisition-sources">${sourceRows}</div>
            <p class="timeline-acquisition-footnote">Other includes individuals, institutions, mixed credits, and blank / not recorded.</p>
          </article>
        </div>
      </foreignObject>`;
    }

    function createSvgMarkup(side) {
      return `<svg class="book-timeline-svg" viewBox="0 0 ${width} 768" role="group" aria-label="Design and acquisition timeline, ${side} page" preserveAspectRatio="xMidYMid meet">
        <title>Design year connected to recorded acquisition years</title>
        <desc>Each row represents a product, combining listing variants. Filled dots show the earliest design year; outlined dots show acquisition years. Marks are colored by product category. A red dashed line marks the current year, ${currentYear}.</desc>
        <g aria-hidden="true">${axisMarkup.join("")}${categoryMarkup}</g>
        ${createProductMarkup(side)}
        ${createDesignExtremePopups(side)}
        ${createAcquisitionSourcePopup(side)}
      </svg>`;
    }

    leftChart.innerHTML = createSvgMarkup("left");
    rightChart.innerHTML = createSvgMarkup("right");

    const legendCategories = categories.slice().sort(function(a, b) {
      const aRank = timelineCategoryOrder.indexOf(a);
      const bRank = timelineCategoryOrder.indexOf(b);
      return (aRank < 0 ? timelineCategoryOrder.length : aRank) -
        (bRank < 0 ? timelineCategoryOrder.length : bRank) ||
        a.localeCompare(b);
    });
    document.querySelector("#book-timeline-category-key").innerHTML = legendCategories.map(function(category) {
      const color = priceCategoryColors[category] || priceCategoryColors.Other;
      const label = timelineCategoryLabels[category] || category;
      return `<span class="book-timeline-category-item">
        <i class="book-timeline-category-swatch" style="background-color:${color}" aria-hidden="true"></i>
        ${escapeHtml(label)}
      </span>`;
    }).join("");

    const multiAcquisitionListings = listings.filter(function(listing) {
      return listing.acquisitionYears.length > 1;
    }).length;
    const multipleDesignListings = listings.filter(function(listing) {
      return listing.designYears.length > 1;
    }).length;
    const acquisitionsBeforeDesign = listings.filter(function(listing) {
      return listing.acquisitionYears.some(function(year) {
        return year < listing.designYear;
      });
    }).length;
    const missingDesignYearListings = data.filter(function(row) {
      return !parseYears(row["Year Designed"]).length;
    }).length;
    const missingAcquisitionYearListings = data.filter(function(row) {
      return !parseYears(row["Date Acquired (into MoMA's Collection)"]).length;
    }).length;
    const notes = [
      `${listings.length} products plotted from ${datedListings.length} listings; earliest design year shown when multiple dates are recorded (${multipleDesignListings}).`,
      `${multiAcquisitionListings} products have multiple acquisition years.`,
      `The dashed red line marks ${currentYear}.`
    ];
    if (acquisitionsBeforeDesign) {
      notes.push(`${acquisitionsBeforeDesign} ${acquisitionsBeforeDesign === 1 ? "product includes" : "products include"} an acquisition year earlier than design; source dates are shown as recorded.`);
    }
    if (missingDesignYearListings) {
      notes.push(`${missingDesignYearListings} listings without a design year are omitted.`);
    }
    if (missingAcquisitionYearListings) {
      notes.push(`${missingAcquisitionYearListings} listings without an acquisition year are omitted.`);
    }
    document.querySelector("#book-timeline-note").textContent = notes.join(" ");
  }

  function getCatalogDot(target) {
    const dot = target instanceof Element ? target.closest(".catalog-dot") : null;
    return dot && dot.getAttribute("aria-hidden") !== "true" && !dot.classList.contains("is-hidden") ? dot : null;
  }

  function renderCatalogSpotlight() {
    const svg = document.querySelector("#catalog-dot-plot svg");
    if (!svg) return;
    const activeIndex = pinnedCatalogIndex !== null ? pinnedCatalogIndex
      : focusedCatalogIndex !== null ? focusedCatalogIndex : hoveredCatalogIndex;
    const activeDot = activeIndex === null ? null : svg.querySelector(`.catalog-dot[data-listing-index="${activeIndex}"]`);
    const activeCategory = activeDot ? clean(products[activeIndex][categoryField]) || "Other" : null;
    document.querySelector('.spread-state[data-scene="5"] .page-left')
      .classList.toggle("is-spotlight-muted", activeDot !== null);
    document.querySelectorAll(".catalog-icon-row [data-category]").forEach(function(icon) {
      icon.classList.toggle("is-spotlight-muted", activeCategory !== null && icon.dataset.category !== activeCategory);
    });
    svg.querySelectorAll(".catalog-dot").forEach(function(dot) {
      const selected = dot === activeDot;
      dot.classList.toggle("is-muted", activeDot !== null && !selected);
      dot.classList.toggle("is-spotlight", selected);
      dot.setAttribute("aria-pressed", String(Number(dot.dataset.listingIndex) === pinnedCatalogIndex));
      if (selected) dot.setAttribute("aria-describedby", "catalog-product-card");
      else dot.removeAttribute("aria-describedby");
    });
    const oldPopup = svg.querySelector(".catalog-popup");
    if (oldPopup) oldPopup.remove();
    if (!activeDot) return;

    const row = products[activeIndex];
    const listing = {
      name: clean(row[productField]) || "Untitled object",
      designer: clean(row["Designer/s"]) || "Designer not listed",
      year: clean(row["Year Designed"]) || "Year not listed",
      category: clean(row[categoryField]) || "Other",
      manufacturer: clean(row["Manufacturers"]),
      price: parsePrice(row["Price ($)"])
    };
    const position = new DOMMatrix(getComputedStyle(activeDot).transform);
    const viewHeight = svg.viewBox.baseVal.height;
    const popupWidth = 98 * 1.75 * 1.25;
    const popupHeight = popupWidth * 370 / 286;
    const y = Math.max(0, Math.min(viewHeight - popupHeight, position.m42 - popupHeight / 2));
    svg.insertAdjacentHTML("beforeend", `<svg class="catalog-popup" role="presentation" y="${y}" width="${popupWidth}" height="${popupHeight}" viewBox="0 0 286 370">
      <foreignObject class="price-object-popup-foreign" width="286" height="370">
        ${productPopupMarkup(listing, "catalog-product-card", "")}
      </foreignObject>
    </svg>`);
    const popup = svg.querySelector(".catalog-popup");
    const card = popup.querySelector(".price-object-card");
    const cardWidth = parseFloat(getComputedStyle(card).width) * popupWidth / 286;
    popup.setAttribute("x", position.m41 - cardWidth - 22);
  }

  function clearCatalogSpotlight() {
    hoveredCatalogIndex = null;
    focusedCatalogIndex = null;
    pinnedCatalogIndex = null;
    renderCatalogSpotlight();
  }

  function initializeCatalogSpotlight() {
    const plot = document.querySelector("#catalog-dot-plot");
    plot.addEventListener("pointerover", function(event) {
      const dot = getCatalogDot(event.target);
      if (!dot || (event.relatedTarget instanceof Node && dot.contains(event.relatedTarget)) || pinnedCatalogIndex !== null) return;
      hoveredCatalogIndex = Number(dot.dataset.listingIndex);
      renderCatalogSpotlight();
    });
    plot.addEventListener("pointerout", function(event) {
      const dot = getCatalogDot(event.target);
      const popup = event.target instanceof Element && event.target.closest(".catalog-popup");
      if ((!dot && !popup) || pinnedCatalogIndex !== null) return;
      const next = event.relatedTarget instanceof Element ? event.relatedTarget : null;
      if (next && ((dot && dot.contains(next)) || next.closest(".catalog-dot, .catalog-popup"))) return;
      hoveredCatalogIndex = null;
      renderCatalogSpotlight();
    });
    plot.addEventListener("focusin", function(event) {
      const dot = getCatalogDot(event.target);
      if (!dot || pinnedCatalogIndex !== null) return;
      hoveredCatalogIndex = null;
      focusedCatalogIndex = Number(dot.dataset.listingIndex);
      renderCatalogSpotlight();
    });
    plot.addEventListener("focusout", function(event) {
      if (!getCatalogDot(event.target) || pinnedCatalogIndex !== null || getCatalogDot(event.relatedTarget)) return;
      focusedCatalogIndex = null;
      renderCatalogSpotlight();
    });
    plot.addEventListener("click", function(event) {
      const dot = getCatalogDot(event.target);
      if (!dot) return;
      const index = Number(dot.dataset.listingIndex);
      pinnedCatalogIndex = pinnedCatalogIndex === index ? null : index;
      hoveredCatalogIndex = pinnedCatalogIndex;
      renderCatalogSpotlight();
    });
    plot.addEventListener("keydown", function(event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      const dot = getCatalogDot(event.target);
      if (!dot) return;
      event.preventDefault();
      dot.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
  }

  function getCatalogListings() {
    const categoryOrder = timelineCategoryOrder.slice().reverse();
    return products.map(function(row, index) {
      return {
        index: index,
        row: row,
        name: clean(row[productField]) || "Untitled object",
        category: clean(row[categoryField]) || "Other"
      };
    }).sort(function(a, b) {
      const aRank = categoryOrder.indexOf(a.category);
      const bRank = categoryOrder.indexOf(b.category);
      return (aRank < 0 ? categoryOrder.length : aRank) -
        (bRank < 0 ? categoryOrder.length : bRank) || a.index - b.index;
    });
  }

  function renderContextObjectIcons() {
    const grid = document.querySelector(".context-object-icons");
    if (grid.hasChildNodes()) return;
    grid.innerHTML = getCatalogListings().map(function(listing) {
      return `<span class="context-object-icon"><img src="${escapeHtml(getObjectIconPath(listing.name, listing.category))}" alt=""></span>`;
    }).join("");
  }

  function renderCatalogDots(filtered) {
    const matches = new Set(filtered);
    const allListings = getCatalogListings();
    const columns = 10;
    const spacingX = 22;
    const spacingY = 21.2;
    const height = Math.max(1, Math.ceil(products.length / columns)) * spacingY;
    const plot = document.querySelector("#catalog-dot-plot");
    const initial = !plot.querySelector("svg");
    if (initial) {
      const dots = allListings.map(function(listing, index) {
        const x = (index % columns + 0.5) * spacingX;
        const y = (Math.floor(index / columns) + 0.5) * spacingY;
        const color = priceCategoryColors[listing.category] || "#353535";
        const label = `${listing.name} / ${listing.category}`;
        return `<g class="catalog-dot" data-listing-index="${listing.index}" role="button" tabindex="0" aria-label="${escapeHtml(label)}" aria-pressed="false" style="transform:translate(${x}px, ${y}px)">
          <rect class="catalog-dot-hit" x="-10" y="-10" width="20" height="20" fill="transparent"></rect>
          <circle class="catalog-dot-circle" r="8.3" fill="${color}"></circle>
        </g>`;
      }).join("");
      plot.innerHTML = `<svg viewBox="0 0 ${columns * spacingX} ${height}" role="group" preserveAspectRatio="xMidYMid meet">${dots}</svg>`;
      document.querySelector("#catalog-dots-switch").disabled = false;
    }

    catalogAnimationTimers.forEach(function(timer) { window.clearTimeout(timer); });
    catalogAnimationTimers = [];
    const svg = plot.querySelector("svg");
    const view = document.querySelector("#catalog-dots-switch").checked ? "dots colored by category" : "product icons";
    svg.setAttribute("aria-label", `${filtered.length} matching product listings, shown as ${view} and grouped by category.`);
    const dotsByIndex = new Map(Array.from(svg.querySelectorAll(".catalog-dot"), function(dot) {
      return [Number(dot.dataset.listingIndex), dot];
    }));
    const listings = allListings.filter(function(listing) { return matches.has(listing.row); });
    allListings.forEach(function(listing) {
      const dot = dotsByIndex.get(listing.index);
      const visible = matches.has(listing.row);
      dot.setAttribute("aria-hidden", String(!visible));
      if (!visible) {
        dot.classList.add("is-hidden");
        dot.setAttribute("tabindex", "-1");
        if (document.activeElement === dot) dot.blur();
      }
    });

    function moveMatches() {
      listings.forEach(function(listing, index) {
        const x = (index % columns + 0.5) * spacingX;
        const y = (Math.floor(index / columns) + 0.5) * spacingY;
        dotsByIndex.get(listing.index).style.transform = `translate(${x}px, ${y}px)`;
      });
    }

    function showMatches() {
      listings.forEach(function(listing) {
        const dot = dotsByIndex.get(listing.index);
        dot.classList.remove("is-hidden");
        dot.setAttribute("tabindex", "0");
      });
    }

    if (initial || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      moveMatches();
      showMatches();
    } else {
      catalogAnimationTimers.push(window.setTimeout(function() {
        moveMatches();
        catalogAnimationTimers.push(window.setTimeout(showMatches, 900));
      }, 650));
    }
  }

  function renderCatalog() {
    if (!products.length) return;
    clearCatalogSpotlight();
    const query = clean(document.querySelector("#catalog-search").value).toLowerCase();
    const selectedDesigner = document.querySelector("#designer-filter").value;
    const selectedCategory = document.querySelector("#category-filter").value;
    const filtered = products.filter(function(row) {
      const searchable = [
        row[productField],
        row["Designer/s"],
        row[categoryField],
        row["Manufacturers"],
        row["Country of Origin"]
      ].join(" ").toLowerCase();
      return (!query || searchable.includes(query)) &&
        (!selectedDesigner || getDesignerNames(row["Designer/s"]).includes(selectedDesigner)) &&
        (!selectedCategory || clean(row[categoryField]) === selectedCategory);
    });
    const matching = query || selectedDesigner || selectedCategory ? " MATCHING" : "";
    const listingLabel = filtered.length === 1 ? "LISTING" : "LISTINGS";
    document.querySelector("#catalog-count").textContent = `${filtered.length}${matching} ${listingLabel}`;
    const matchingCategories = new Set(filtered.map(function(row) {
      return clean(row[categoryField]) || "Other";
    }));
    document.querySelectorAll(".catalog-icon-row [data-category]").forEach(function(icon) {
      icon.classList.toggle("is-muted", !matchingCategories.has(icon.dataset.category));
    });
    renderCatalogDots(filtered);
  }

  function updateNavigation() {
    progressDots.forEach(function(dot, index) {
      const active = index === activeScene;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "step");
      else dot.removeAttribute("aria-current");
      dot.disabled = isTurning;
    });

    const number = String(activeScene + 1).padStart(2, "0");
    document.querySelector("#spread-counter").innerHTML = `${number} <span>/</span> ${String(scenes.length).padStart(2, "0")}`;
    const previousButton = document.querySelector("#previous-scene");
    const nextButton = document.querySelector("#next-scene");
    const sceneLabel = scenes[activeScene].getAttribute("aria-label");
    let announcement = sceneLabel;
    previousButton.disabled = isTurning || activeScene === 0;
    nextButton.disabled = isTurning || activeScene === scenes.length - 1;
    previousButton.setAttribute("aria-label", "Previous spread");
    nextButton.setAttribute("aria-label", "Next spread");

    if (activeScene === 1) {
      const years = ["1929", "1932", "1939", "1974"];
      const nextLabels = ["Highlight 1929", "Highlight 1932", "Highlight 1939", "Highlight 1974", "Show 1974 catalog photos", "Highlight Arne Jacobsen's ashtray", "Dim the left page", "Dim the left page", "Highlight annual transactions", "Highlight collection size", "Restore catalog listing count", "Show catalog object icons", "Next spread"];
      const previousLabels = ["Previous spread", "Show history overview", "Highlight 1929", "Highlight 1932", "Highlight 1939", "Show all history milestones", "Show 1974 catalog photos", "Highlight Arne Jacobsen's ashtray", "Highlight Arne Jacobsen's ashtray", "Show all Today facts", "Highlight annual transactions", "Highlight collection size", "Show all Today facts"];
      announcement = contextStage === 0
        ? `${sceneLabel}. History overview. Next highlights the milestones in order.`
        : contextStage === 12
          ? `${sceneLabel}. The catalog listing count is highlighted, with icons representing the listings.`
          : contextStage === 11
            ? `${sceneLabel}. All Today statistics are visible; the left page remains dimmed.`
            : contextStage === 10
              ? `${sceneLabel}. Annual transactions and collection size are highlighted; the catalog listing count remains dimmed.`
              : contextStage === 9
                ? `${sceneLabel}. Annual transactions are highlighted; the remaining Today statistics are dimmed.`
                : contextStage === 8
                  ? `${sceneLabel}. The left page is dimmed. Next highlights annual transactions.`
                  : contextStage === 7
                    ? `${sceneLabel}. History overview restored. Next dims the left page.`
                    : contextStage === 6
                      ? `${sceneLabel}. Arne Jacobsen's ashtray is highlighted in the 1974 catalog.`
                      : contextStage === 5
                        ? `${sceneLabel}. 1974 highlighted. The catalog cover and an interior page are shown.`
                        : `${sceneLabel}. Milestones through ${years[contextStage - 1]} highlighted.`;
      nextButton.setAttribute("aria-label", nextLabels[contextStage]);
      previousButton.setAttribute("aria-label", previousLabels[contextStage]);
    } else if (activeScene === 3) {
      const stageLabels = {
        1: "lowest-priced product",
        2: "median-priced product",
        3: "highest-priced product"
      };
      if (priceStage === 4) {
        announcement = `${sceneLabel}. The base chart is back. Next advances to the next spread.`;
      } else if (priceStage > 0) {
        const listing = priceSpotlights[priceStage];
        announcement = `${sceneLabel}. ${stageLabels[priceStage]}: ${listing ? `${listing.name}, ${currencyFormat(listing.price)}` : "loading listing"}.`;
      } else {
        announcement = `${sceneLabel}. The base chart is shown. Next reveals the lowest, median, and highest priced products.`;
      }

      const nextLabels = {
        0: "Show the lowest-priced product",
        1: "Show the median-priced product",
        2: "Show the highest-priced product",
        3: "Return to the base price chart",
        4: "Next spread"
      };
      const previousLabels = {
        0: "Previous spread",
        1: "Return to the base price chart",
        2: "Show the lowest-priced product",
        3: "Show the median-priced product",
        4: "Show the highest-priced product"
      };
      nextButton.setAttribute("aria-label", nextLabels[priceStage]);
      previousButton.setAttribute("aria-label", previousLabels[priceStage]);
    } else if (activeScene === 4) {
      const [earliest, latest] = designExtremes;
      if (timelineAcquisitionRevealed && timelineAcquisitionSummary) {
        const sourceDescription = timelineAcquisitionSummary.sources.map(function(source) {
          return `${source.label.toLowerCase()}: ${source.count} of ${timelineAcquisitionSummary.total}, ${source.percentage.toFixed(1)} percent`;
        }).join("; ");
        announcement = `${sceneLabel}. Acquisition sources across ${timelineAcquisitionSummary.total} listings. ${sourceDescription}. Other includes individual donors, institutions, mixed credits, and blank or unlisted sources.`;
      } else if (timelineExtremesRevealed && earliest && latest) {
        announcement = `${sceneLabel}. Earliest designed: ${earliest.name}, ${earliest.year}. Most recently designed: ${latest.name}, ${latest.year}.`;
        announcement += " Next shows the acquisition source breakdown.";
      } else {
        announcement = `${sceneLabel}. Next reveals the earliest and most recently designed objects.`;
      }
      nextButton.setAttribute(
        "aria-label",
        timelineAcquisitionRevealed
          ? "Next spread"
          : timelineExtremesRevealed
            ? "Show acquisition source breakdown"
            : "Show earliest and most recently designed objects"
      );
      previousButton.setAttribute(
        "aria-label",
        timelineAcquisitionRevealed
          ? "Show design-year popups"
          : timelineExtremesRevealed
            ? "Hide design-year popups"
            : "Previous spread"
      );
    } else if (activeScene === 2) {
      const highlightedNames = ["Chair", "Storage", "Lighting"];
      const nextLabels = [
        "Highlight available products",
        "Show designer gender ratio",
        "Highlight women designers",
        "Show Ray Eames and Anna Castelli Ferrieri",
        "Show four featured designers",
        "Show their share of listings",
        "Show category overview",
        "Dim product and designer totals",
        "Highlight chairs",
        "Highlight storage",
        "Highlight lighting",
        "Show combined category share",
        "Next spread"
      ];
      const previousLabels = [
        "Previous spread",
        "Show category overview",
        "Highlight available products",
        "Show designer gender ratio",
        "Highlight women designers",
        "Show Ray Eames and Anna Castelli Ferrieri",
        "Show four featured designers",
        "Show their share of listings",
        "Show category overview",
        "Show overview with dimmed totals",
        "Highlight chairs",
        "Highlight storage",
        "Highlight lighting"
      ];
      if (categoryProfileStage === 0) {
        announcement = `${sceneLabel}. Next highlights available products and designers, then the categories.`;
      } else if (categoryProfileStage === 1) {
        announcement = `${sceneLabel}. ${categoryProfileSummary ? categoryProfileSummary.total : "Available"} products highlighted. Next shows the designer gender ratio.`;
      } else if (categoryProfileStage >= 2 && categoryProfileStage <= 4) {
        announcement = categoryProfileSummary
          ? `${sceneLabel}. ${categoryProfileSummary.womenDesignerCount} of ${categoryProfileSummary.designerCount} designers are women, approximately ${Math.round(categoryProfileSummary.womenDesignerCount / categoryProfileSummary.designerCount * 100)} percent. ${["Next highlights women designers.", "Next shows Ray Eames and Anna Castelli Ferrieri.", "Ray Eames and Anna Castelli Ferrieri are shown. Next shows four featured designers."][categoryProfileStage - 2]}`
          : sceneLabel;
      } else if (categoryProfileStage === 5) {
        announcement = `${sceneLabel}. Portraits of Charles Eames, Ray Eames, Anna Castelli Ferrieri, and Alvar Aalto. Next shows their share of listings.`;
      } else if (categoryProfileStage === 6 && categoryProfileSummary) {
        announcement = `${sceneLabel}. ${categoryProfileSummary.featuredDesignerCount} designers are credited on ${categoryProfileSummary.featuredDesignerListingCount} of ${categoryProfileSummary.total} listings. ${document.querySelector("#featured-designers-note").textContent} Next shows the category overview.`;
      } else if (categoryProfileStage === 7) {
        announcement = `${sceneLabel}. Category overview. Next dims the product and designer totals.`;
      } else if (categoryProfileStage === 8) {
        announcement = `${sceneLabel}. Product and designer totals dimmed. Next highlights chairs.`;
      } else if (categoryProfileStage < 12) {
        const category = categoryProfileSummary && categoryProfileSummary.categories.find(function(item) {
          return item.name === highlightedNames[categoryProfileStage - 9];
        });
        announcement = category
          ? `${sceneLabel}. ${category.label}: ${category.count} listings, ${category.percentage.toFixed(1)} percent.`
          : sceneLabel;
      } else if (categoryProfileStage === 12 && categoryProfileSummary) {
        announcement = `${sceneLabel}. Chairs, storage, and lighting account for ${categoryProfileSummary.featuredCount} of ${categoryProfileSummary.total} listings, ${categoryProfileSummary.featuredPercentage.toFixed(1)} percent, about 90 percent. Next advances to the next spread.`;
      }
      nextButton.setAttribute("aria-label", nextLabels[categoryProfileStage]);
      previousButton.setAttribute("aria-label", previousLabels[categoryProfileStage]);
    }

    document.querySelector("#scene-announcer").textContent = announcement;
    document.querySelector("#book").dataset.scene = String(activeScene);
    document.querySelector(".scroll-instruction").textContent =
      activeScene === 1 && contextStage < 12
        ? "SCROLL TO EXPLORE HISTORY"
        : activeScene === 3 && !priceCycleComplete
          ? "SCROLL TO EXPLORE PRICES"
          : activeScene === 2 && categoryProfileStage < 12
            ? "SCROLL TO EXPLORE CATEGORIES"
            : activeScene === 4 && !timelineExtremesRevealed
              ? "SCROLL TO REVEAL DESIGN EXTREMES"
              : activeScene === 4 && !timelineAcquisitionRevealed
                ? "SCROLL TO REVEAL ACQUISITION SOURCES"
                : "SCROLL TO TURN THE STORY";
  }

  function goToScene(requestedScene) {
    const boundedScene = Math.max(0, Math.min(scenes.length - 1, requestedScene));
    if (isTurning || boundedScene === activeScene) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const direction = boundedScene > activeScene ? 1 : -1;
    const nextScene = activeScene + direction;
    const current = scenes[activeScene];
    const target = scenes[nextScene];
    const turningPage = direction > 0 ? current : target;

    target.classList.add("is-turn-target");
    target.setAttribute("aria-hidden", "true");
    target.inert = true;

    turningPage.classList.add(direction > 0 ? "is-turning-out" : "is-turning-in");
    isTurning = true;
    updateNavigation();

    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        if (!completed) turningPage.classList.add("is-turning");
      });
    });

    let completed = false;
    function finishTurn() {
      if (completed) return;
      completed = true;
      turningPage.removeEventListener("transitionend", onTransitionEnd);
      window.clearTimeout(fallbackTimer);

      current.classList.remove("is-active");
      current.setAttribute("aria-hidden", "true");
      current.inert = true;
      target.classList.remove("is-turn-target");
      target.classList.add("is-active");
      target.setAttribute("aria-hidden", "false");
      target.inert = false;
      const previousScene = activeScene;
      activeScene = nextScene;
      if (previousScene === 1) {
        contextStage = 0;
        document.querySelector(".context-process-spread").dataset.contextStage = "0";
      }
      if (previousScene === 4) {
        timelineExtremesRevealed = false;
        timelineAcquisitionRevealed = false;
        document.querySelector(".timeline-spread").classList.remove("has-extreme-spotlight", "has-acquisition-spotlight");
        const acquisitionPopup = document.querySelector(".timeline-acquisition-popup-foreign");
        if (acquisitionPopup) acquisitionPopup.setAttribute("aria-hidden", "true");
      }
      if (previousScene === 2) {
        categoryProfileStage = 0;
        document.querySelector(".category-profile-spread").dataset.categoryStage = "base";
        document.querySelector("#designer-ratio").hidden = true;
        document.querySelector("#designer-ratio-note").hidden = true;
        document.querySelector("#designer-portraits").hidden = true;
        document.querySelectorAll(".portrait-extra").forEach(function(portrait) {
          portrait.hidden = true;
        });
        const insight = document.querySelector("#category-profile-insight");
        insight.hidden = true;
        insight.classList.remove("is-aggregate");
      }
      if (previousScene === 5) clearCatalogSpotlight();
      if (previousScene === 3 || activeScene === 3) resetPriceSequence();

      turningPage.classList.remove("is-turning-out", "is-turning-in", "is-turning");
      isTurning = false;
      updateNavigation();

      if (activeScene !== boundedScene) {
        window.setTimeout(function() {
          goToScene(boundedScene);
        }, 80);
      }
    }

    function onTransitionEnd(event) {
      if (event.target === turningPage && event.propertyName === "transform") finishTurn();
    }

    turningPage.addEventListener("transitionend", onTransitionEnd);
    const fallbackTimer = window.setTimeout(finishTurn, reducedMotion ? 50 : 1000);
  }

  function isEditing(target) {
    return target instanceof Element && Boolean(target.closest("input, select, textarea"));
  }

  function initializeCategoryFilter() {
    const select = document.querySelector("#category-filter");
    const button = document.querySelector("#category-filter-button");
    const value = document.querySelector("#category-filter-value");
    const selectedDot = document.querySelector("#category-filter-selected-dot");
    const menu = document.querySelector("#category-filter-menu");
    const control = document.querySelector(".category-filter-control");

    function updateSelection() {
      value.textContent = select.selectedOptions[0].textContent;
      selectedDot.hidden = !select.value;
      if (select.value) {
        selectedDot.style.setProperty("--category-color", priceCategoryColors[select.value] || "#353535");
      }
      menu.querySelectorAll(".category-filter-option").forEach(function(item) {
        item.setAttribute("aria-pressed", String(item.dataset.value === select.value));
      });
    }

    function closeMenu() {
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
    }

    Array.from(select.options).forEach(function(option) {
      const choice = document.createElement("button");
      choice.type = "button";
      choice.className = "category-filter-option";
      choice.dataset.value = option.value;
      choice.setAttribute("aria-pressed", String(option.selected));
      if (option.value) {
        const dot = document.createElement("span");
        dot.className = "category-filter-dot";
        dot.setAttribute("aria-hidden", "true");
        dot.style.setProperty("--category-color", priceCategoryColors[option.value] || "#353535");
        choice.appendChild(dot);
      }
      choice.appendChild(document.createTextNode(option.textContent));
      choice.addEventListener("click", function() {
        select.value = option.value;
        updateSelection();
        select.dispatchEvent(new Event("change", { bubbles: true }));
        closeMenu();
        button.focus();
      });
      menu.appendChild(choice);
    });

    button.addEventListener("click", function() {
      const opening = menu.hidden;
      menu.hidden = !opening;
      button.setAttribute("aria-expanded", String(opening));
      if (opening) menu.querySelector('[aria-pressed="true"]').focus();
    });
    control.addEventListener("keydown", function(event) {
      if (event.key === "Escape" && !menu.hidden) {
        event.preventDefault();
        event.stopPropagation();
        closeMenu();
        button.focus();
      }
    });
    control.addEventListener("focusout", function(event) {
      if (!control.contains(event.relatedTarget)) closeMenu();
    });
    updateSelection();
    select.hidden = true;
    button.hidden = false;
  }

  function initializeNavigation() {
    document.querySelector("#previous-scene").addEventListener("click", function() {
      retreatExperience();
    });
    document.querySelector("#next-scene").addEventListener("click", function() {
      advanceExperience();
    });
    progressDots.forEach(function(dot) {
      dot.addEventListener("click", function() {
        const destination = Number(dot.dataset.go);
        if (destination === activeScene && activeScene === 3) {
          resetPriceSequence();
          updateNavigation();
        } else if (destination === activeScene && activeScene === 1) {
          setContextStage(0);
        } else if (destination === activeScene && activeScene === 2) {
          setCategoryProfileStage(0);
        } else {
          goToScene(destination);
        }
      });
    });

    document.addEventListener("pointerdown", function(event) {
      const target = event.target instanceof Element ? event.target : null;
      if (pinnedPriceIndex !== null && !(target && target.closest(".price-dot, .price-object-popup"))) {
        pinnedPriceIndex = null;
        hoveredPriceIndex = null;
        renderPriceSpotlight();
      }
      if (pinnedCatalogIndex !== null && !(target && target.closest(".catalog-dot, .catalog-popup"))) {
        clearCatalogSpotlight();
      }
    });

    function bookExceedsViewport() {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth ||
        document.documentElement.scrollHeight > document.documentElement.clientHeight;
    }

    window.addEventListener("wheel", function(event) {
      if (bookExceedsViewport()) return;
      if (isEditing(event.target) || (event.target instanceof Element && event.target.closest(".category-filter-menu")) || Math.abs(event.deltaY) < 24) return;
      event.preventDefault();
      const now = performance.now();
      if (now - lastWheelTime < 780) return;
      lastWheelTime = now;
      if (event.deltaY > 0) advanceExperience();
      else retreatExperience();
    }, { passive: false });

    window.addEventListener("keydown", function(event) {
      if (event.key === "Escape" && activeScene === 1 && contextStage > 0) {
        setContextStage(0);
        return;
      }
      if (event.key === "Escape" && activeScene === 2 && categoryProfileStage > 0) {
        setCategoryProfileStage(0);
        return;
      }
      if (event.key === "Escape" && activeScene === 4 && timelineAcquisitionRevealed) {
        setTimelineAcquisitionVisible(false);
        return;
      }
      if (event.key === "Escape" && activeScene === 4 && timelineExtremesRevealed) {
        setTimelineExtremesVisible(false);
        return;
      }
      if (event.key === "Escape" && (pinnedPriceIndex !== null || hoveredPriceIndex !== null || focusedPriceIndex !== null)) {
        pinnedPriceIndex = null;
        hoveredPriceIndex = null;
        focusedPriceIndex = null;
        renderPriceSpotlight();
        return;
      }
      if (event.key === "Escape" && (pinnedCatalogIndex !== null || hoveredCatalogIndex !== null || focusedCatalogIndex !== null)) {
        clearCatalogSpotlight();
        return;
      }
      const focusedControl = event.target instanceof Element && event.target.closest("button, a, [role='button']");
      if (bookExceedsViewport() || isEditing(event.target) || focusedControl || event.altKey || event.ctrlKey || event.metaKey) return;
      let direction = 0;
      if (event.key === "ArrowDown" || event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") direction = 1;
      if (event.key === "ArrowUp" || event.key === "ArrowLeft" || event.key === "PageUp") direction = -1;
      if (!direction) return;
      event.preventDefault();
      if (direction > 0) advanceExperience();
      else retreatExperience();
    });

    window.addEventListener("touchstart", function(event) {
      if (bookExceedsViewport()) return;
      if (event.target instanceof Element && event.target.closest(".category-filter-menu")) return;
      if (event.touches.length === 1) touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }, { passive: true });

    window.addEventListener("touchend", function(event) {
      if (bookExceedsViewport()) {
        touchStart = null;
        return;
      }
      if (!touchStart || !event.changedTouches.length) return;
      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - touchStart.x;
      const deltaY = touch.clientY - touchStart.y;
      touchStart = null;
      if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 45) return;
      const direction = Math.abs(deltaY) >= Math.abs(deltaX)
        ? (deltaY < 0 ? 1 : -1)
        : (deltaX < 0 ? 1 : -1);
      if (direction > 0) advanceExperience();
      else retreatExperience();
    }, { passive: true });

    document.querySelector("#catalog-search").addEventListener("input", function() {
      renderCatalog();
    });
    document.querySelector("#designer-filter").addEventListener("change", function() {
      renderCatalog();
    });
    document.querySelector("#category-filter").addEventListener("change", function() {
      renderCatalog();
    });
    document.querySelector("#catalog-dots-switch").addEventListener("change", function(event) {
      const plot = document.querySelector("#catalog-dot-plot");
      const showIcons = !event.target.checked;
      if (showIcons && !plot.querySelector(".catalog-dot-art")) {
        plot.querySelectorAll(".catalog-dot").forEach(function(dot) {
          const row = products[Number(dot.dataset.listingIndex)];
          const name = clean(row[productField]) || "Untitled object";
          const category = clean(row[categoryField]) || "Other";
          dot.insertAdjacentHTML("beforeend", `<foreignObject class="catalog-dot-art" x="-10" y="-10" width="20" height="20" aria-hidden="true">
            <div xmlns="http://www.w3.org/1999/xhtml"><img src="${escapeHtml(getObjectIconPath(name, category))}" alt=""></div>
          </foreignObject>`);
        });
      }
      plot.classList.toggle("is-icon-view", showIcons);
      const svg = plot.querySelector("svg");
      const count = svg.querySelectorAll('.catalog-dot[aria-hidden="false"]').length;
      svg.setAttribute("aria-label", `${count} matching product listings, shown as ${showIcons ? "product icons" : "dots colored by category"} and grouped by category.`);
    });
    initializeCatalogSpotlight();
  }

  function initializeBook() {
    document.querySelector("#previous-scene").disabled = true;
    scenes.forEach(function(scene, index) {
      scene.inert = index !== activeScene;
    });
    updateNavigation();
    initializeNavigation();
  }

  document.addEventListener("load", function(event) {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.matches(".price-object-art img, .catalog-dot-art img, .context-object-icon img")) return;
    try {
      positionProductArtwork(image);
    } catch (error) {
      console.error("Could not center product artwork:", error);
    }
  }, true);

  document.addEventListener("error", function(event) {
    const image = event.target;
    if (image instanceof HTMLImageElement && image.matches(".catalog-dot-art img, .context-object-icon img")) {
      console.error(`Could not load product artwork: ${image.src}`);
    }
  }, true);

  initializeBook();

  fetch("MoMA Design Objects.csv")
    .then(function(response) {
      if (!response.ok) throw new Error(`CSV request failed with status ${response.status}.`);
      return response.text();
    })
    .then(parseCsv)
    .then(function(rows) {
      products = rows.filter(function(row) {
        return clean(row[productField]);
      });
      if (!products.length) throw new Error("The CSV did not contain any product listings.");
      populateOverview(products);
      renderCategoryProfile(products);
      renderPriceDistribution(products);
      findDesignExtremes(products);
      renderCatalog();
      if (contextStage === 12) renderContextObjectIcons();
      renderBookTimeline(products);
    })
    .catch(showError);
})();
