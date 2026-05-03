import LOCAL_STORAGE from "../../../storage-keys/local.json";
import type { Field } from "../tools";

const DEFAULT_MOPED: Field = {
  value: "Permis cyclomoteur - AM",
  active: false,
};

const DEFAULT_MOTORCYCLE: Field = {
  value: "Permis moto - A",
  active: false,
};

const DEFAULT_CAR: Field = {
  value: "Permis auto - B",
  active: true,
};

const DEFAULT_HEAVY_TRUCK: Field = {
  value: "Permis poids lourds - C",
  active: false,
};

const DEFAULT_PASSENGER_TRANSPORT: Field = {
  value: "Permis transport de personnes - D",
  active: false,
};

const DEFAULT_TRAILER: Field = {
  value: "Permis remorque - E",
  active: false,
};

const isVisibleStorage =
  localStorage.getItem(LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.IS_VISIBLE) ||
  "true";

const isVisible = isVisibleStorage === "true";

const title =
  localStorage.getItem(LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.TITLE) || "Permis";

const mopedStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.MOPED,
);

const moped = mopedStorage
  ? (JSON.parse(mopedStorage) as Field)
  : DEFAULT_MOPED;

const motorcycleStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.MOTORCYCLE,
);

const motorcycle = motorcycleStorage
  ? (JSON.parse(motorcycleStorage) as Field)
  : DEFAULT_MOTORCYCLE;

const carStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.CAR,
);

const car = carStorage ? (JSON.parse(carStorage) as Field) : DEFAULT_CAR;

const heavyTruckStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.HEAVY_TRUCK,
);

const heavyTruck = heavyTruckStorage
  ? (JSON.parse(heavyTruckStorage) as Field)
  : DEFAULT_HEAVY_TRUCK;

const passengerTransportStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.PASSENGER_TRANSPORT,
);

const passengerTransport = passengerTransportStorage
  ? (JSON.parse(passengerTransportStorage) as Field)
  : DEFAULT_PASSENGER_TRANSPORT;

const trailerStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.TRAILER,
);

const trailer = trailerStorage
  ? (JSON.parse(trailerStorage) as Field)
  : DEFAULT_TRAILER;

export default class Licenses {
  isVisible: boolean = $state(isVisible);
  title: string = $state(title);

  moped: Field = $state(moped);
  motorcycle: Field = $state(motorcycle);
  car: Field = $state(car);
  heavyTruck: Field = $state(heavyTruck);
  passengerTransport: Field = $state(passengerTransport);
  trailer: Field = $state(trailer);

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.IS_VISIBLE,
      this.isVisible.toString(),
    );
  }

  saveTitleToStorage() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.TITLE,
      this.title,
    );
  }

  updateMopedLicense() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.MOPED,
      JSON.stringify(this.moped),
    );
  }

  updateMotorcycleLicense() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.MOTORCYCLE,
      JSON.stringify(this.motorcycle),
    );
  }

  updateCarLicense() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.CAR,
      JSON.stringify(this.car),
    );
  }

  updateHeavyTruckLicense() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.HEAVY_TRUCK,
      JSON.stringify(this.heavyTruck),
    );
  }

  updatePassengerTransportLicense() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.PASSENGER_TRANSPORT,
      JSON.stringify(this.passengerTransport),
    );
  }

  updateTrailerLicense() {
    localStorage.setItem(
      LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.TRAILER,
      JSON.stringify(this.trailer),
    );
  }
}
