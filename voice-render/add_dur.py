# expose Kokoro's per-sound durations (/encoder/Clip_output_0) as a second model output
import onnx,sys
m=onnx.load(sys.argv[1]);m.graph.output.append(onnx.helper.make_tensor_value_info('/encoder/Clip_output_0',onnx.TensorProto.FLOAT,None));onnx.save(m,sys.argv[2])
