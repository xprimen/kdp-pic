import { renderHook, act, waitFor } from "@testing-library/react";
import { getSubmawil } from "@/lib/actions/users";
import { useCallback, useState } from "react";
import { TSubmawil } from "@/types";
import { jest } from "@jest/globals";

jest.mock("@/lib/actions/users", () => ({
  getSubmawil: jest.fn(),
}));

const mockedGetSubmawil = getSubmawil as jest.MockedFunction<typeof getSubmawil>;

describe("tryGetSubMawil", () => {
  const mockToken = "mockToken";
  const mockUserdata = { mawil: "1" };
  const mockSubMawil: TSubmawil[] = [
    { id: 1, nama_submawil: "SubMawil1" },
  ];

  beforeEach(() => {
    mockedGetSubmawil.mockClear();
  });

  it("should fetch submawils and update state on success", async () => {
    mockedGetSubmawil.mockResolvedValue(mockSubMawil);

    const { result } = renderHook(() => {
      const [subMawils, setSubMawils] = useState<TSubmawil[]>([]);
      const tryGetSubMawil = useCallback(async () => {
        const newSubMawil = await getSubmawil(
          mockToken,
          Number(mockUserdata.mawil)
        );
        setSubMawils(newSubMawil);
      }, []);

      return { subMawils, tryGetSubMawil };
    });

    await act(async () => {
      await result.current.tryGetSubMawil();
    });

    await waitFor(() => {
      expect(result.current.subMawils).toEqual(mockSubMawil);
    });
    expect(getSubmawil).toHaveBeenCalledWith(
      mockToken,
      Number(mockUserdata.mawil)
    );
  });

  it("should handle error when fetching submawils", async () => {
    const error = new Error("Failed to fetch submawils");
    mockedGetSubmawil.mockRejectedValue(error);
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const { result } = renderHook(() => {
      const [subMawils, setSubMawils] = useState<TSubmawil[]>([]);
      const tryGetSubMawil = useCallback(async () => {
        try {
          const newSubMawil = await getSubmawil(
            mockToken,
            Number(mockUserdata.mawil)
          );
          setSubMawils(newSubMawil);
        } catch (e) {
          console.error(e);
        }
      }, []);

      return { subMawils, tryGetSubMawil };
    });

    await act(async () => {
      await result.current.tryGetSubMawil();
    });

    expect(result.current.subMawils).toEqual([]);
    expect(getSubmawil).toHaveBeenCalledWith(
      mockToken,
      Number(mockUserdata.mawil)
    );
    consoleErrorSpy.mockRestore();
  });
});
