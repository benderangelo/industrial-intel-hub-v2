import { describe, it, expect } from "vitest";
import { caseMachines } from "@/data/caseData";

const byId = (id: string) => {
  const machine = caseMachines.find((entry) => entry.id === id);
  if (!machine) throw new Error(`máquina ${id} não encontrada`);
  return machine;
};

const tabSpec = (id: string, tab: string, label: string) =>
  byId(id).technicalTabs.find((entry) => entry.id === tab)?.specs.find((spec) => spec.label === label)?.value;

describe("variantes de máquina", () => {
  it("D Series não herda motor, transmissão e hidráulica da GR935", () => {
    for (const id of ["836d", "836d-awd", "856d", "856d-awd"]) {
      const machine = byId(id);
      expect(machine.subsystems.powertrain.Motor).toBe(machine.engine);
      expect(machine.subsystems.powertrain.Transmissão).toBe(machine.transmission);
      expect(tabSpec(id, "powertrain", "Motor")).toContain("FPT");
      expect(tabSpec(id, "powertrain", "Transmissão")).toContain("ZF");
      expect(tabSpec(id, "hydraulics", "Fluxo")).not.toBe("63 GPM");
      expect(machine.technicalSummary.find((item) => item.label === "Transmissão")?.value).toBe(machine.transmission);
      expect(machine.technicalSummary.find((item) => item.label === "Lâmina")?.value).not.toBe("14 ft");
    }
  });

  it("AWD aparece na tração das variantes AWD", () => {
    expect(byId("856d-awd").subsystems.powertrain.Tração).toContain("AWD");
    expect(byId("856d").subsystems.powertrain.Tração).toBe("6x4");
  });

  it("GR935 continua com os próprios dados", () => {
    expect(tabSpec("gr935", "powertrain", "Motor")).toBe("Cummins QSL8.9 turbo diesel");
    expect(tabSpec("gr935", "hydraulics", "Fluxo")).toBe("63 GPM");
  });

  it("toda variante mostra o próprio motor e peso nas abas técnicas", () => {
    for (const machine of caseMachines) {
      const motor = tabSpec(machine.id, "powertrain", "Motor");
      if (motor !== undefined) expect(motor).toBe(machine.subsystems.powertrain.Motor);
      const peso = tabSpec(machine.id, "structure", "Peso");
      if (peso !== undefined) expect(peso).toBe(machine.subsystems.structure.Peso);
    }
  });
});
