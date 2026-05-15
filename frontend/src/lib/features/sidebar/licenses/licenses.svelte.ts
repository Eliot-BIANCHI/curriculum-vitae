import LOCAL_STORAGE from "../../../storage-keys/local.json";
import Field, { type FieldConstructor } from "../../field.svelte";

const DEFAULT_MOPED: FieldConstructor = {
  value: "Permis cyclomoteur - AM",
  active: false,
};

const DEFAULT_MOTORCYCLE: FieldConstructor = {
  value: "Permis moto - A",
  active: false,
};

const DEFAULT_CAR: FieldConstructor = {
  value: "Permis auto - B",
  active: true,
};

const DEFAULT_HEAVY_TRUCK: FieldConstructor = {
  value: "Permis poids lourds - C",
  active: false,
};

const DEFAULT_PASSENGER_TRANSPORT: FieldConstructor = {
  value: "Permis transport de personnes - D",
  active: false,
};

const DEFAULT_TRAILER: FieldConstructor = {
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
  ? (JSON.parse(mopedStorage) as FieldConstructor)
  : DEFAULT_MOPED;

const motorcycleStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.MOTORCYCLE,
);

const motorcycle = motorcycleStorage
  ? (JSON.parse(motorcycleStorage) as FieldConstructor)
  : DEFAULT_MOTORCYCLE;

const carStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.CAR,
);

const car = carStorage
  ? (JSON.parse(carStorage) as FieldConstructor)
  : DEFAULT_CAR;

const heavyTruckStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.HEAVY_TRUCK,
);

const heavyTruck = heavyTruckStorage
  ? (JSON.parse(heavyTruckStorage) as FieldConstructor)
  : DEFAULT_HEAVY_TRUCK;

const passengerTransportStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.PASSENGER_TRANSPORT,
);

const passengerTransport = passengerTransportStorage
  ? (JSON.parse(passengerTransportStorage) as FieldConstructor)
  : DEFAULT_PASSENGER_TRANSPORT;

const trailerStorage = localStorage.getItem(
  LOCAL_STORAGE.SIDEBAR.ITEMS.LICENSES.TRAILER,
);

const trailer = trailerStorage
  ? (JSON.parse(trailerStorage) as FieldConstructor)
  : DEFAULT_TRAILER;

export default class Licenses {
  isVisible: boolean = $state(isVisible);
  title: string = $state(title);

  moped: Field = $state(new Field(moped));
  motorcycle: Field = $state(new Field(motorcycle));
  car: Field = $state(new Field(car));
  heavyTruck: Field = $state(new Field(heavyTruck));
  passengerTransport: Field = $state(new Field(passengerTransport));
  trailer: Field = $state(new Field(trailer));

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
